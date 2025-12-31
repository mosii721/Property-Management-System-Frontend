
import { createPayment, deletePayment, getPayment, getPayments, updatePayment } from "@/api/payments";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const usePayments = () => {
    return useQuery({
        queryKey:["payments"],
        queryFn:getPayments
    })
}

export const usePayment = (id:string) => {
    return useQuery({
        queryKey: ["payments", id],
        queryFn: () => getPayment(id),
        enabled: !!id,
});
}

export const useCreatePayment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['createPayments'],
        mutationFn: createPayment,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['payments'],exact:true})
        }
    })
}

export const useUpdatePayment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['updatePayment'],
        mutationFn: updatePayment,
        onSuccess: (variables) => {
            queryClient.invalidateQueries({queryKey:['payments'],exact:true})
            queryClient.invalidateQueries({queryKey:['payments',variables.id]})
        }
    })
}

export const useDeletePayment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['deletePayment'],
        mutationFn: deletePayment,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['payments'],exact:true})
        }
    })
}