import { useForm, type FieldValues } from 'react-hook-form'
import { useAuthStore } from '../model/auth.store'
import { LoginSchema, type LoginFormValues } from '../model/login-form.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { loginApi } from '../api/login'
import type { User } from '@/entities/user'
import { toast } from 'react-toastify'

export const useAuth = () => {
  const [visibility, setVisibility] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    accessToken: token,
    login,
    logout,
    setUser
  } = useAuthStore()


  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(LoginSchema) })

  const typeHandler = () => {
    setVisibility((prev) => !prev)
  }

  const formHandler = (data: FieldValues) => {
    setLoading(true)
    loginApi(data.email, data.password).then((res) => {
      const token: string = res?.token
      const user: Omit<User, "token"> = {
        email: res.email,
        name: res.name,
        role: res.role,
        id: res.id
      }
      setUser(user)
      login(token)
    }).catch(error => {
      console.log(error)
      toast(error, {
        type: 'error'
      });
    }).finally(() => {
      setLoading(false)
    })
  }

  return {
    token,
    login,
    logout,
    isAuthenticated: !token,
    register,
    handleSubmit,
    errors,
    visibility,
    typeHandler,
    formHandler,
    loading
  }
}