import { create } from 'zustand'

type AuthState = {
  accessToken: string | null
  login: (token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: '123', // #mock
  login: (token) => set({accessToken: token}),
  logout: () => set({accessToken: null})
}))