import { createGarbage, deleteGarbage, getGarbage, getGarbages, updateGarbage } from "@/api/garbage";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const useGarbages = () => {
    return useQuery({
        queryKey:["garbages"],
        queryFn:getGarbages
    })
}

export const useGarbage = (id:string) => {
    return useQuery({
        queryKey: ["garbages", id],
        queryFn: () => getGarbage(id),
        enabled: !!id,
});
}

export const useCreateGarbage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['createGarbages'],
        mutationFn: createGarbage,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['garbages'],exact:true})
        }
    })
}

export const useUpdateGarbage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['updateGarbage'],
        mutationFn: updateGarbage,
        onSuccess: (variables) => {
            queryClient.invalidateQueries({queryKey:['garbages'],exact:true})
            queryClient.invalidateQueries({queryKey:['garbages',variables.id]})
        }
    })
}

export const useDeleteGarbage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['deleteGarbage'],
        mutationFn: deleteGarbage,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['garbages'],exact:true})
        }
    })
}