import "dotenv/config";
import { z } from "zod";
const schema = z.object({
 NODE_ENV:z.enum(["development","test","production"]).default("development"),
 HOST:z.string().default("0.0.0.0"), PORT:z.coerce.number().int().min(1).max(65535).default(4000),
 DATABASE_URL:z.string().min(1), CORS_ORIGINS:z.string().default("http://localhost:8000"),
 TRUST_PROXY:z.enum(["true","false"]).default("false")
});
const parsed=schema.safeParse(process.env);
if(!parsed.success){console.error("Invalid environment:",parsed.error.flatten().fieldErrors);process.exit(1);}
export const env={...parsed.data,corsOrigins:parsed.data.CORS_ORIGINS.split(",").map(x=>x.trim()).filter(Boolean),trustProxy:parsed.data.TRUST_PROXY==="true"};
