import { z } from "zod"

export const LoginSchema = z.object({
  email: z.email({ error: "Digite um e-mail válido." }),
  password: z.string({ error: "A senha precisa conter no minimo 8 caracteres." }).min(8)
}).required()

export type LoginFormValues = z.infer<typeof LoginSchema>;