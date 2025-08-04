import redis from "./redis";

const SCHEMA_HASH_KEY = "schema-html-hash";

export async function getCachedSchemaHash(): Promise<string | null> {
  return await redis.get(SCHEMA_HASH_KEY);
}

export async function updateSchemaHash(hash: string): Promise<void> {
  await redis.set(SCHEMA_HASH_KEY, hash);
}
