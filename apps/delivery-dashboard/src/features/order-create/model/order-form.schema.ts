import { z } from "zod"

export const OrderSchema = z.object({
  customer_name: z.string({ error: "O nome precisa conter no ínimo 3 caracteres" }).min(3),
  street: z.string({ error: "Adicione sua rua" }).min(3),
  home_number: z.string({ error: "Adicione o número da sua residencia" }).min(3),
  neighborhood: z.string({ error: "Adicione seu bairro" }).min(3),
  city: z.string({ error: "Adicione sua cidade " }).min(3),
  state: z.string({ error: "Adicione seu Estado" }).min(3),
  zip_code: z.string({ error: "Adicione seu CEP" }).min(3),
  order_items: z.string({ error: "No minimo um Item!" })
}).required()

export type OrderFormValues = z.infer<typeof OrderSchema>;