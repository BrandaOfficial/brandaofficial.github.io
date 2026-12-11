import {pool} from "../../db/pool.js";
import type {CreateRequestInput} from "./request.schema.js";
export async function insertRequest(input:CreateRequestInput,ref:string){
 const result=await pool.query(
  `INSERT INTO service_requests(reference_code,full_name,phone,email,category,subject,details,privacy_consent)
   VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING reference_code,created_at`,
  [ref,input.name,input.phone,input.email||null,input.category,input.subject,input.details,input.consent]
 );
 return result.rows[0] as {reference_code:string;created_at:Date};
}
