
import { createUnit, deleteUnit, getUnit, getUnits, updateUnit } from "@/api/units";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const useUnits = () => {
    return useQuery({
        queryKey:["units"],
        queryFn:getUnits
    })
}

export const useUnit = (id:string) => {
    return useQuery({
        queryKey: ["units", id],
        queryFn: () => getUnit(id),
        enabled: !!id,
});
}

export const useCreateUnit = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['createUnits'],
        mutationFn: createUnit,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['units'],exact:true})
        }
    })
}

export const useUpdateUnit = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['updateUnit'],
        mutationFn: updateUnit,
        onSuccess: (variables) => {
            queryClient.invalidateQueries({queryKey:['units'],exact:true})
            queryClient.invalidateQueries({queryKey:['units',variables.id]})
        }
    })
}

export const useDeleteUnit = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['deleteUnit'],
        mutationFn: deleteUnit,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['unitss'],exact:true})
        }
    })
}