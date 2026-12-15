import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { CustomerService } from "../../application/customerService.ts";
import z from "zod";
import { CustomerSchema } from "../../domain/customer.ts";



export function registerCreateCustomersTool(
  server: McpServer,
  service: CustomerService,
) {
  server.registerTool('create_customer', {
    description: 'Do create a customer',
    inputSchema: {
      name: z.string().describe('Full name of customer'),
      phone: z.string().describe('phone number of customer')
    },
    outputSchema: {
      id: z.string().describe('MongoDB ObjectID od newerly customer'),
      message: z.string().describe('Confirmation message')
    }
  }, async ({ name, phone }) => {
    try {
      const customers = await service.createCustomer({ name, phone });
      return {
        content: [{
          type: "text",
          text: JSON.stringify(customers)
        }],
        structuredContent: customers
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