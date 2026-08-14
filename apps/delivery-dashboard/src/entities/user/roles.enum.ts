export const Roles = {
  ADMIN:"ADMIN",
  MANAGER: "MANAGER"
} as const

export type Role = (typeof Roles)[keyof typeof Roles]