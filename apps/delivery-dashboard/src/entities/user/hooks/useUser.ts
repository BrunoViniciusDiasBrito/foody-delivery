import type { Role } from '../roles.enum'

type UserType = { roles: Role }

export const useUser = () => {
  const user: UserType = { // #mock
    roles: "ADMIN"
  }

  return {
    user
  }
}