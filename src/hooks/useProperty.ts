
import { createProperty, deleteProperty, getProperties, getProperty, updateProperty } from "@/api/properties";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const useProperties = () => {
    return useQuery({
        queryKey:["properties"],
        queryFn:getProperties
    })
}

export const useProperty = (id:string) => {
    return useQuery({
        queryKey: ["properties", id],
        queryFn: () => getProperty(id),
        enabled: !!id,
});
}

export const useCreateProperty = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['createProperties'],
        mutationFn: createProperty,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['properties'],exact:true})
        }
    })
}

export const useUpdateProperty = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['updateProperty'],
        mutationFn: updateProperty,
        onSuccess: (variables) => {
            queryClient.invalidateQueries({queryKey:['properties'],exact:true})
            queryClient.invalidateQueries({queryKey:['properties',variables.id]})
        }
    })
}

export const useDeleteProperty = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['deleteProperty'],
        mutationFn: deleteProperty,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['properties'],exact:true})
        }
    })
}