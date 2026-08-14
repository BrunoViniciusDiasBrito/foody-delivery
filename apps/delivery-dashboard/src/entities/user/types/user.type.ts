import type { Role } from '../roles.enum'

export type User = {
  id: string,
  name: string,
  role: Role,
  email: string,
  token: string
}