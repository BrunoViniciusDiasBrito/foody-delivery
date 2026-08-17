import { useAuthStore } from '@/features/auth/model/auth.store'
import axios from "axios"
import { toast } from "react-toastify"

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json"
  }
})

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,

  (error) => {
    console.log(error)
    if (error.code === "ERR_NETWORK") {
      toast(error.message, {
        type: 'error'
      });
      useAuthStore.getState().logout()
    }

    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      toast(`${error.status} - Não Autorizado`, {
        type: 'error',
        onClose () {
          window.location.href = "/Entrar";
        }
      })
      useAuthStore.getState().logout()
    }

    return Promise.reject(error);
  },
);