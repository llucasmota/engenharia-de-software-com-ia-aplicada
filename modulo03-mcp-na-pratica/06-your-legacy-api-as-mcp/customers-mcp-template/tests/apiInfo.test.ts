import { describe, it, after, before } from "node:test";
import { creatTestClient } from "./helper.ts";
import { Client } from "@modelcontextprotocol/sdk/client";
import { type Customer } from "../src/domain/customer.ts";
import assert from "node:assert";

type CustomerResult = { structuredContent: { customers: Customer[] } }


describe('Customer Resources', () => {
  let client: Client;
  before(async () => {
    client = await creatTestClient();
  })
  after(async () => {
    await client.close()
  })
  it('should list the customers://api-info resources', async () => {
    const { resources } = await client.listResources(
    );

    const info = resources.find(r => r.uri === 'customers://api-info')

    assert.ok(info, 'customers://api-info sould exists')
  })
})