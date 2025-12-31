
import { createLease, deleteLease, getLease, getLeases, updateLease } from "@/api/leases";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const useLeases = () => {
    return useQuery({
        queryKey:["leases"],
        queryFn:getLeases
    })
}

export const useLease = (id:string) => {
    return useQuery({
        queryKey: ["leases", id],
        queryFn: () => getLease(id),
        enabled: !!id,
});
}

export const useCreateLease = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['createLeases'],
        mutationFn: createLease,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['leases'],exact:true})
        }
    })
}

export const useUpdateLease = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['updateLease'],
        mutationFn: updateLease,
        onSuccess: (variables) => {
            queryClient.invalidateQueries({queryKey:['leases'],exact:true})
            queryClient.invalidateQueries({queryKey:['leases',variables.id]})
        }
    })
}

export const useDeleteLease = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['deleteLease'],
        mutationFn: deleteLease,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['leases'],exact:true})
        }
    })
}