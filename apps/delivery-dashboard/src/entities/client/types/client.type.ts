export type Client = {
  id: string,
  clientCode: string,
  name: string,
  address: {
    street: string,
    number: number,
    code: string,
    state: string,
    city: string,
    country: string,
    neighborhood: string
  }
}