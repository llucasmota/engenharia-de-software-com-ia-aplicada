import z from "zod";

export const CustomerSchema = z.object({
  _id: z.string().optional(),
  name: z.string(),
  phone: z.string(),


})

export const CustomerQuerySchema = z.object({
  _id: z.string().optional().describe('MongoDB ObjectId of customer'),
  name: z.string().optional().describe('Full name of customer'),
  phone: z.string().optional().describe('phone number of customer')

})

export type CustomerQuery = z.infer<typeof CustomerQuerySchema>

export type Customer = z.infer<typeof CustomerSchema>




export type CreatedCustomer = { message: string, id: string }
