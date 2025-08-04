import crypto from "crypto";
import redis from "./redis";
import { FormSchema } from "@/utils/types";

const SCHEMA_KEY = "form-schema";

function hashSchema(schema: object): string {
  return crypto.createHash("sha256").update(JSON.stringify(schema)).digest("hex");
}

export async function getCachedSchemaOrFetch(): Promise<{
  schema: FormSchema | null;
  schemaHash: string | null;
}> {
  let cachedSchema: FormSchema | null = null;
  let cachedHash: string | null = null;

  try {
    const cachedSchemaJSON = await redis.get(SCHEMA_KEY);

    if (cachedSchemaJSON) {
      try {
        cachedSchema = JSON.parse(cachedSchemaJSON);
        cachedHash = hashSchema(cachedSchema as object);
        console.log("Loaded schema from Redis.");
      } catch (err) {
        console.error("Failed to parse cached schema:", err);
        cachedSchema = null;
        cachedHash = null;
      }
    }
  } catch (err) {
    console.error("Error accessing Redis:", err);
  }

  try {
    const res = await fetch("http://localhost:3000/api/form-schema");

    if (!res.ok) {
      console.warn("Schema fetch failed, status:", res.status);
      if (cachedSchema && cachedHash) {
        return { schema: cachedSchema, schemaHash: cachedHash };
      }
      return { schema: null, schemaHash: null };
    }

    const latestSchema: FormSchema = await res.json();
    const latestHash = hashSchema(latestSchema);

    if (latestHash !== cachedHash) {
      console.log("New schema detected. Updating Redis...");
      try {
        await redis.set(SCHEMA_KEY, JSON.stringify(latestSchema));
      } catch (err) {
        console.warn("Failed to update Redis:", err);
      }
      return { schema: latestSchema, schemaHash: latestHash };
    } else {
      console.log("Schema unchanged. Using cached version.");
      return { schema: cachedSchema!, schemaHash: cachedHash! };
    }
  } catch (err) {
    console.error("Schema fetch error:", err);
    if (cachedSchema && cachedHash) {
      return { schema: cachedSchema, schemaHash: cachedHash };
    }
    return { schema: null, schemaHash: null };
  }
}
