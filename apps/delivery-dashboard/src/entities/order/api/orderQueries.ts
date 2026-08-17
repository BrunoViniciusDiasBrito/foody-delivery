import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { orderAPI } from './order.api'

export const orderKeys = {
  all: ["orders"] as const,
  list: () => [...orderKeys.all, "list"] as const,
  detail: (id: string) => [...orderKeys.all, "detail", id] as const
}

export function useOrders () {
  return useQuery({
    queryKey: orderKeys.list(),
    queryFn: orderAPI.findAll
  })
}


export function useOrder (id: string = "") {
  return useQuery({
    queryKey: orderKeys.detail(id),
    queryFn: () => orderAPI.findById(id),
    enabled: !!id
  })
}

export function useCreateOrder () {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: orderAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.list()
      })
    }
  })
}

export function useUpdateOrderStatus () {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: string;
    }) => orderAPI.updateStatus(id, status),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.list(),
      });

      queryClient.invalidateQueries({
        queryKey: orderKeys.detail(variables.id),
      });
    },
  });
}