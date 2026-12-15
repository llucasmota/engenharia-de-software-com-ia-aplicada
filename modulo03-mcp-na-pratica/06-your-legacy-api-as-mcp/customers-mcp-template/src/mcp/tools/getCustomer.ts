import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { CustomerService } from "../../application/customerService.ts";
import z from "zod";
import { type CustomerQuery, CustomerQuerySchema, CustomerSchema } from "../../domain/customer.ts";



export function registerGetCustomersTool(
  server: McpServer,
  service: CustomerService,
) {
  server.registerTool('get_customer', {
    description: 'Obtain a customer by name, _id, or phone number',
    inputSchema: CustomerQuerySchema,
    outputSchema: {
      customer: CustomerSchema.nullable()
        .describe('Customer details if found , otherwise null!')
    }
  }, async (query: CustomerQuery) => {
    try {
      const customer = await service.findCustomer(query);
      return {
        content: [{
          type: "text",
          text: JSON.stringify(customer)
        }],
        structuredContent: { customer }
      }

    } catch (error) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Failed to create customers. Error ${error instanceof Error ? error.message : String(error)}`
          }
        ]
      }

    }

  })
}