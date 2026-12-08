import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(
  await readFile(
    resolve(root, 'skills/ath-project-knowledge/manifest.json'),
    'utf8',
  ),
);
const toolInfo = JSON.parse(
  await readFile(
    resolve(root, 'skills/ath-project-knowledge/tool-info.json'),
    'utf8',
  ),
);
const snapshotPath = resolve(
  root,
  manifest.officialContract.snapshot.replace(/^runtime\//, ''),
);
const snapshotBytes = await readFile(snapshotPath);
const snapshot = JSON.parse(snapshotBytes.toString('utf8'));
const sha = createHash('sha256').update(snapshotBytes).digest('hex');
if (sha !== manifest.officialContract.snapshotSha256)
  throw Error('Snapshot hash does not match the Skill manifest.');
if (
  JSON.stringify(Object.keys(snapshot.tools).sort()) !==
  JSON.stringify(Object.keys(toolInfo.officialTools).sort())
)
  throw Error('Snapshot tools do not match declared Skill tools.');
if (
  JSON.stringify(snapshot.selectedOperations) !==
  JSON.stringify(toolInfo.officialTools)
)
  throw Error('Snapshot operations do not match tool-info declarations.');
const expectedSourcePaths = [
  'packages/contracts/src/base.ts',
  'packages/contracts/src/identity.ts',
  'packages/contracts/src/knowledge.ts',
];
if (
  expectedSourcePaths.some(
    (path) => !/^[a-f0-9]{64}$/.test(snapshot.sourceHashes?.[path] ?? ''),
  )
)
  throw Error('Snapshot is missing required source hashes.');
if (!/^[a-f0-9]{64}$/.test(snapshot.catalogSha256 ?? ''))
  throw Error('Snapshot must record the exact catalog artifact hash.');
if (!snapshot.tools.ath_knowledge.tree)
  throw Error('Snapshot is missing the knowledge tree operation.');
process.stdout.write(
  JSON.stringify({
    snapshot: manifest.officialContract.snapshot,
    tools: Object.keys(snapshot.tools).length,
    operations: Object.values(snapshot.selectedOperations).reduce(
      (count, value) => count + value.length,
      0,
    ),
    components: Object.keys(snapshot.schemas).length,
    snapshotSha256: sha,
  }) + '\n',
);
