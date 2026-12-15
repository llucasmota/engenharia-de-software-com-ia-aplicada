import { describe, it, after, before } from "node:test";
import { creatTestClient } from "./helper.ts";
import { Client } from "@modelcontextprotocol/sdk/client";
import assert from "node:assert";




describe('Customer Prompts Suite', () => {
  let client: Client;
  before(async () => {
    client = await creatTestClient();
  })
  after(async () => {
    await client.close()
  })
  it('it should return the find_customer_prompt', async () => {
    const result = await client.getPrompt({
      name: 'find_customer_prompt',
      arguments: { name: 'John' }
    })

    const text = result.messages[0].content
    assert.ok('text' in text && text.text.includes('get_customer'), 'Prompt should reference the get_customer tool')
    assert.ok('text' in text && text.text.includes('John'), 'Prompt should include the query')
  })

})