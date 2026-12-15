import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { CustomerHttpClient } from "../infrastructure/customerHttpClient.ts";
import { registerListCustomersTool } from "./tools/listCustomers.ts";
import { CustomerService } from "../application/customerService.ts";
import { registerApiInfoResources } from "./resources/apiInfo.ts";
import { registerCreateCustomersTool } from "./tools/createCustomer.ts";
import { registerGetCustomersTool } from "./tools/getCustomer.ts";
import { registerFindCustomerPrompt } from "./prompts/findCustomer.ts";

const BASE_URL = "http://localhost:9999/v1";

const c = new CustomerHttpClient(BASE_URL);
const customers = await c.listCustomers();
console.log(customers);

const service = new CustomerService(BASE_URL)

export const server = new McpServer({
    name: "@erickwendel/ew-customers-mcp",
    version: "0.0.1",
});

registerListCustomersTool(server, service)
registerGetCustomersTool(server, service)
registerFindCustomerPrompt(server)
registerCreateCustomersTool(server, service)
registerApiInfoResources(server, BASE_URL)
