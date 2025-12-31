
import { createMaintainanceRequest, deleteMaintainanceRequest, getMaintainanceRequest, getMaintainanceRequests, updateMaintainanceRequest } from "@/api/maintainace_request";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const useMaintainanceRequests = () => {
    return useQuery({
        queryKey:["maintainance-requests"],
        queryFn:getMaintainanceRequests
    })
}

export const useMaintainanceRequest = (id:string) => {
    return useQuery({
        queryKey: ["maintainance-requests", id],
        queryFn: () => getMaintainanceRequest(id),
        enabled: !!id,
});
}

export const useCreateMaintainanceRequest = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['createMaintainanceRequests'],
        mutationFn: createMaintainanceRequest,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['maintainance-requests'],exact:true})
        }
    })
}

export const useUpdateMaintainanceRequest = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['updateLease'],
        mutationFn: updateMaintainanceRequest,
        onSuccess: (variables) => {
            queryClient.invalidateQueries({queryKey:['maintainance-requests'],exact:true})
            queryClient.invalidateQueries({queryKey:['maintainance-requests',variables.id]})
        }
    })
}

export const useDeleteMaintainanceRequest = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['deleteLease'],
        mutationFn: deleteMaintainanceRequest,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['maintainance-requests'],exact:true})
        }
    })
}