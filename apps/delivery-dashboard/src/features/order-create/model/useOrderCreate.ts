import { useForm, type FieldValues } from 'react-hook-form';
import { OrderSchema, type OrderFormValues } from './order-form.schema'
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useCreateOrder } from '@/entities/order/api/orderQueries';
import { useAuthStore } from '@/features/auth/model/auth.store';

export const useOrderCreate = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<OrderFormValues>({ resolver: zodResolver(OrderSchema) })

  const [loading, setLoading] = useState(false) // logo substituir essas aççoes com o query client mutation
  const createOrder = useCreateOrder()
  const { user } = useAuthStore()

  type itemType = {
    quantity: string,
    size: string,
    name: string
  }
  const itemFormater = (item: itemType[]) => {
    const item_parsed = {
      quantity: item.slice(0, 1),
      size: item.slice(-1),
      name: item.slice(3, item.length - 2)
    }

    return item_parsed
  }

  const saveOrder = async (data: FieldValues) => {
    setLoading(true)

    try {
      // para api de cliente
      const name = data.customer_name

      // // para api items do pedido
      const order_items: itemType[][] = data.order_items.split(",")
      const order_items_parsed = order_items.map((item: itemType[]) => itemFormater(item))

      const dataRequest = {
        client: {
          name,
          address: {
            street: data.street,
            number: data.home_number,
            code: data.zip_code,
            state: data.state,
            city: data.city,
            country: "Brasil",
            neighborhood: data.neighborhood
          }
        },
        user: {
          id: user?.id
        },
        items: order_items_parsed
      }

      await createOrder.mutateAsync(dataRequest)

      toast("Pedido criado!", { type: 'success' })
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log(error)
      toast("Ops, ocorreu um erro!", { type: 'error' })
    }
  }

  const cancelHandler = () => {
    reset()
    navigation.back()
  }

  return {
    handleSubmit,
    register,
    errors,
    reset,
    saveOrder,
    loading,
    cancelHandler
  }
}