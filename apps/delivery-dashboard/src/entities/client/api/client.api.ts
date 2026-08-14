import { clients } from '@/mock/mock_client'

export const getClientById = (clientId: number | undefined) => {
  const client = clients.find(client => client.clientId === clientId)

  return {
    client
  }
}