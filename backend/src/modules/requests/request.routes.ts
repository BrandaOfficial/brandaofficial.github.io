import type {FastifyInstance} from "fastify";
import {randomBytes} from "node:crypto";
import {createRequestSchema} from "./request.schema.js";
import {insertRequest} from "./request.repository.js";
export async function requestRoutes(app:FastifyInstance){
 app.post("/api/v1/requests",{config:{rateLimit:{max:5,timeWindow:"15 minutes"}}},async(req,reply)=>{
  const parsed=createRequestSchema.safeParse(req.body);
  if(!parsed.success)return reply.code(400).send({error:{code:"VALIDATION_ERROR",message:"Please check the submitted fields.",fields:parsed.error.flatten().fieldErrors}});
  try{
   const ref=`NN-${randomBytes(4).toString("hex").toUpperCase()}`;
   const saved=await insertRequest(parsed.data,ref);
   return reply.code(201).send({data:{referenceCode:saved.reference_code,createdAt:saved.created_at},message:"Your request has been received."});
  }catch(err){
   req.log.error({err},"Could not save service request");
   return reply.code(503).send({error:{code:"REQUEST_UNAVAILABLE",message:"The request could not be saved right now. Please try again later."}});
  }
 });
}
