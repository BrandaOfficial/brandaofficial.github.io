import {z} from "zod";
export const createRequestSchema=z.object({
 name:z.string().trim().min(2).max(120),
 phone:z.string().trim().min(7).max(32).regex(/^[0-9+()\\-\\s.]+$/),
 email:z.string().trim().email().max(254).optional().or(z.literal("")),
 category:z.enum(["search","registration","classification","objection","renewal","other"]),
 subject:z.string().trim().min(4).max(180),
 details:z.string().trim().min(20).max(5000),
 consent:z.literal(true)
});
export type CreateRequestInput=z.infer<typeof createRequestSchema>;
