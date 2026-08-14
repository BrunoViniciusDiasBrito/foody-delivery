import type { User } from '@/entities/user'
import { create } from 'zustand'
import { persist } from "zustand/middleware"

type AuthState = {
  accessToken: string | null,
  user: Omit<User, "token"> | null,
  login: (token: string) => void,
  logout: () => void,
  setUser: (user: Omit<User, "token">) => void
}

export const useAuthStore = create<AuthState>()(persist(
  (set) => ({
    accessToken: null,
    user: null,
    login: (token) => set({ accessToken: token }),
    logout: () => set({ accessToken: null, user: null }),
    setUser: (user) => set({ user: user })
  }),
  {
    name: "auth-store"
  }
))