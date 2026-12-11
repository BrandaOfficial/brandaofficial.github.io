import {readFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {dirname,resolve} from "node:path";
import {pool} from "./pool.js";
const here=dirname(fileURLToPath(import.meta.url));
try{const sql=await readFile(resolve(here,"../../migrations/001_create_requests.sql"),"utf8");await pool.query(sql);console.log("Database migration completed.");}
catch(err){console.error("Migration failed:",err);process.exitCode=1;}
finally{await pool.end();}
