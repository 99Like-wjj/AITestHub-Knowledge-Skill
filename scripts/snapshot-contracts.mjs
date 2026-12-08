import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { z } from 'zod';
import { compactContracts } from './compact-contracts.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const platformRootArgument = process.argv[2];
const compiledContractsArgument = process.argv[3];
const artifactPath = process.argv[4];
const targetName = process.argv[5] ?? 'knowledge.snapshot.json';
if (!platformRootArgument || !compiledContractsArgument || !artifactPath)
  throw Error(
    'Usage: node scripts/snapshot-contracts.mjs <platform-root> <compiled-knowledge-js> <artifact-path> [snapshot-name]',
  );
if (!/^knowledge(?:\.[a-z0-9-]+)*\.snapshot\.json$/.test(targetName))
  throw Error('Invalid immutable snapshot name.');
if (
  artifactPath.startsWith('/') ||
  artifactPath.includes('\\') ||
  artifactPath.split('/').includes('..')
)
  throw Error('Artifact path must be a portable platform-relative POSIX path.');

const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
const platformRoot = resolve(platformRootArgument);
const contractPath = resolve(platformRoot, artifactPath);
const contractBytes = await readFile(contractPath);
const contract = JSON.parse(contractBytes.toString('utf8'));
if (contract.schemaVersion !== 'ath.local-sdk-contract.v1')
  throw Error('Unsupported contract artifact schema.');
if (!Array.isArray(contract.tools) || !contract.components)
  throw Error('Contract artifact must contain tools and components.');

const compiledContractsPath = resolve(compiledContractsArgument);
const compiled = await import(pathToFileURL(compiledContractsPath).href);
const componentNames = [
  'knowledgeContentSchema',
  'knowledgeIndexItemSchema',
  'knowledgeIndexResponseSchema',
  'knowledgeEntryResponseSchema',
  'knowledgeRevisionSchema',
  'knowledgeComparisonSchema',
  'knowledgeSelectionReceiptSchema',
  'knowledgeSelectionHistorySchema',
  'knowledgeOperationStatusSchema',
  'knowledgeSpaceSchema',
  'knowledgeSpaceImpactSchema',
  'knowledgeTreeQuerySchema',
  'knowledgeTreeResponseSchema',
];
const jsonSchemaOptions = {
  target: 'draft-2020-12',
  unrepresentable: 'throw',
  io: 'input',
};
const schemas = Object.fromEntries(
  componentNames.map((name) => {
    const schema = compiled[name];
    if (!schema) throw Error(`Missing compiled contract ${name}`);
    return [`knowledge.${name}`, z.toJSONSchema(schema, jsonSchemaOptions)];
  }),
);

const toolInfo = JSON.parse(
  await readFile(
    resolve(root, 'skills/ath-project-knowledge/tool-info.json'),
    'utf8',
  ),
);
const allowedTools = toolInfo.officialTools;
const operationStatusEntries = allowedTools.ath_operation_status;
if (
  !Array.isArray(operationStatusEntries) ||
  operationStatusEntries.some(
    (entry) => typeof entry !== 'string' || !entry.startsWith('get '),
  )
)
  throw Error('ath_operation_status entries must use "get <operation>".');

function collectBranches(raw) {
  const node = raw;
  if (Array.isArray(node.anyOf) || Array.isArray(node.oneOf)) {
    if (
      Object.keys(node).some(
        (key) => !['$schema', 'type', 'anyOf', 'oneOf'].includes(key),
      )
    )
      throw Error('Unsupported contract wrapper.');
    return (node.anyOf ?? node.oneOf).flatMap(collectBranches);
  }
  const op = node.properties?.op?.const;
  if (
    typeof op !== 'string' ||
    node.type !== 'object' ||
    node.additionalProperties !== false
  )
    throw Error('Unsupported operation branch.');
  return [node];
}

function selectedBranch(toolName, branch) {
  const op = branch.properties.op.const;
  if (toolName !== 'ath_operation_status')
    return allowedTools[toolName].includes(op);
  return (
    op === 'get' &&
    ['op', 'operation', 'key'].every((name) => branch.required.includes(name))
  );
}

const toolBranches = Object.fromEntries(
  Object.keys(allowedTools).map((toolName) => {
    const tool = contract.tools.find(
      (candidate) => candidate.name === toolName,
    );
    if (!tool) throw Error(`Missing current tool ${toolName}`);
    const branches = collectBranches(tool.inputSchema);
    const selected = branches.filter((branch) =>
      selectedBranch(toolName, branch),
    );
    if (!selected.length)
      throw Error(`No declared operation remains for ${toolName}`);
    if (toolName === 'ath_operation_status' && selected.length !== 1)
      throw Error('ath_operation_status must contain one operation lookup.');
    const byOperation = Object.fromEntries(
      selected.map((branch) => [branch.properties.op.const, branch]),
    );
    if (Object.keys(byOperation).length !== selected.length)
      throw Error(`Duplicate operation branch for ${toolName}`);
    return [toolName, byOperation];
  }),
);

const sourcePaths = [
  'packages/contracts/src/base.ts',
  'packages/contracts/src/identity.ts',
  'packages/contracts/src/knowledge.ts',
];
const sourceHashes = Object.fromEntries(
  await Promise.all(
    sourcePaths.map(async (path) => [
      path,
      hash(await readFile(resolve(platformRoot, path))),
    ]),
  ),
);
const selectedOperations = {
  ath_knowledge: allowedTools.ath_knowledge,
  ath_knowledge_changes: allowedTools.ath_knowledge_changes,
  ath_operation_status: operationStatusEntries,
};
const rootedSchemas = Object.fromEntries(
  Object.entries(schemas).filter(([, schema]) => schema.$defs),
);
const inlineSchemas = Object.fromEntries(
  Object.entries(schemas).filter(([, schema]) => !schema.$defs),
);
const compacted = compactContracts(inlineSchemas, toolBranches);
const snapshot = {
  artifactVersion: contract.artifactVersion,
  protocolVersion: contract.protocolVersion,
  structuralValidationOnly: true,
  serverRemainsBusinessAuthority: true,
  selectedOperations,
  sourceHashes,
  catalogSha256: hash(contractBytes),
  tools: compacted.tools,
  schemas: { ...compacted.schemas, ...rootedSchemas },
  $defs: compacted.$defs,
};
const serialized = JSON.stringify(snapshot, null, 2) + '\n';
await mkdir(resolve(root, 'src/contracts'), { recursive: true });
await writeFile(resolve(root, 'src/contracts', targetName), serialized);
process.stdout.write(
  JSON.stringify({
    toolCount: Object.keys(compacted.tools).length,
    operationCount: Object.values(selectedOperations).reduce(
      (count, value) => count + value.length,
      0,
    ),
    componentCount: Object.keys(schemas).length,
    snapshotSha256: hash(serialized),
  }) + '\n',
);
