import { type CreatedCustomer, type Customer } from "../domain/customer.ts";

export class CustomerHttpClient {
  private baseUrl: string;
  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async listCustomers(): Promise<Customer[]> {
    const res = await fetch(`${this.baseUrl}/customers`);
    return res.json() as Promise<Customer[]>

  }

  async getCustomersById(id: string): Promise<Customer | null> {
    const res = await fetch(`${this.baseUrl}/customers/${id}`);
    if (res.status === 404) return null
    return res.json() as Promise<Customer>

  }

  async createCustomer(customer: Customer): Promise<CreatedCustomer> {
    const res = await fetch(`${this.baseUrl}/customers`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(customer) });
    return res.json() as Promise<CreatedCustomer>;

  }

}