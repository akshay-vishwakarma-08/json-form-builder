import redis from "./redis";

export async function getCachedHtml(hash: string): Promise<string | null> {
  return redis.get(`form-html:${hash}`);
}

export async function setCachedHtml(hash: string, html: string): Promise<void> {
  await redis.set(`form-html:${hash}`, html);
}
