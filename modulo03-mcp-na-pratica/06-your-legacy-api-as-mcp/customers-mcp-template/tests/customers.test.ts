import { describe, it, after, before } from "node:test";
import { creatTestClient } from "./helper.ts";
import { Client } from "@modelcontextprotocol/sdk/client";
import { type Customer } from "../src/domain/customer.ts";
import assert from "node:assert";

type CustomersResult = { structuredContent: { customers: Customer[] } }



type CreateCustomerResult = { structuredContent: { message: string, id: string } }


describe('Customer MCP Suite', () => {
  let client: Client;
  before(async () => {
    client = await creatTestClient();
  })
  after(async () => {
    await client.close()
  })
  it('should list all customers', async () => {
    const result = await client.callTool({
      name: 'list_customers',
      arguments: {}
    }) as unknown as CustomersResult

    assert.ok(Array.isArray(result.structuredContent.customers), 'Should return an array of customers')
  })

  let createdId = '';
  it('should create a customer', async () => {
    const customer = {
      name: 'Antonia',
      phone: ' +5561987653456'
    }

    const result = await client.callTool({
      name: 'create_customer',
      arguments: customer
    }) as unknown as CreateCustomerResult

    const resultGetCustomer = await client.callTool({
      name: 'get_customer',
      arguments: {
        name: 'Antonia'
      }
    }) as unknown as Customer

    assert.ok(result.structuredContent.id, 'Should contain id')

    assert.ok(result.structuredContent.message, `Should user ${customer.name} created`)
    /// TODO: remover depois

    createdId = result.structuredContent.id;
  })

  it('should update a customer', async () => {
    const customer = {
      _id: createdId,
      name: 'Antonia',
      phone: ' +5561987653456'
    }

    const result = await client.callTool({
      name: 'update_customer',
      arguments: customer
    }) as unknown as CreateCustomerResult

    // const resultGetCustomer = await client.callTool({
    //   name: 'get_customer',
    //   arguments: {
    //     name: 'Antonia'
    //   }
    // }) as unknown as Customer

    assert.ok(result.structuredContent.id, 'Should contain id')

    assert.ok(result.structuredContent.message, `Should user ${customer.name} created`)
  })
})