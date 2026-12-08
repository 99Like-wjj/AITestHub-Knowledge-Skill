import { z } from 'zod';
import snapshot from './contracts/knowledge.0.1.13.snapshot.json' with { type: 'json' };
import { fail } from './errors.js';

/** Generated official structural snapshots; refinements/current permissions remain server authority. */
export const contractProvenance = Object.freeze({
  protocolVersion: snapshot.protocolVersion,
  sourceHashes: snapshot.sourceHashes,
  catalogSha256: snapshot.catalogSha256,
});
type JsonSchemaInput = Parameters<typeof z.fromJSONSchema>[0];
const definitions = snapshot.$defs;
const tools = new Map(
  Object.entries(snapshot.tools).map(([name, operations]) => [
    name,
    new Map(
      Object.entries(operations).map(([op, schema]) => [
        op,
        z.fromJSONSchema({
          ...(schema as Record<string, unknown>),
          $defs: definitions,
        } as JsonSchemaInput),
      ]),
    ),
  ]),
);
const components = new Map(
  Object.entries(snapshot.schemas).map(([name, schema]) => [
    name,
    z.fromJSONSchema({
      ...(schema as Record<string, unknown>),
      $defs: {
        ...definitions,
        ...((schema as { $defs?: Record<string, unknown> }).$defs ?? {}),
      },
    } as JsonSchemaInput),
  ]),
);
export function officialSchema<T>(name: string): z.ZodType<T> {
  const schema = components.get(`knowledge.${name}`);
  if (!schema)
    return fail('CONTRACT_UNAVAILABLE', '此包未包含所需官方知识结构契约。');
  return schema as z.ZodType<T>;
}
export function validateOfficialArguments(name: string, args: unknown): void {
  const operations = tools.get(name);
  if (!operations)
    return fail('TOOL_NOT_ALLOWED', '此领域适配器未声明此工具。');
  const op =
    args && typeof args === 'object' && !Array.isArray(args) && 'op' in args
      ? args.op
      : undefined;
  const schema = typeof op === 'string' ? operations.get(op) : undefined;
  if (!schema?.safeParse(args).success)
    return fail(
      'OFFICIAL_ARGUMENTS_INVALID',
      '参数不符合包内固定官方工具分支契约，未发送。',
    );
}
