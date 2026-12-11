import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import {env} from "./config/env.js";
import {pool} from "./db/pool.js";
import {requestRoutes} from "./modules/requests/request.routes.js";
export function buildApp(){
 const app=Fastify({logger:{level:env.NODE_ENV==="production"?"info":"debug",redact:["req.headers.authorization","req.headers.cookie"]},trustProxy:env.trustProxy,bodyLimit:16384});
 app.register(helmet);
 app.register(cors,{origin(origin,cb){if(!origin||env.corsOrigins.includes(origin))cb(null,true);else cb(new Error("Origin is not allowed by CORS"),false);},methods:["GET","POST","OPTIONS"]});
 app.register(rateLimit,{global:true,max:100,timeWindow:"15 minutes"});
 app.get("/health",async(_req,reply)=>{try{await pool.query("SELECT 1");return {status:"ok",database:"connected"};}catch{return reply.code(503).send({status:"error",database:"unavailable"});}});
 app.register(requestRoutes);
 app.setNotFoundHandler((_req,reply)=>reply.code(404).send({error:{code:"NOT_FOUND",message:"The requested endpoint does not exist."}}));
 return app;
}
