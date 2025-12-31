import { createAnnouncment, deleteAnnouncment, getAnnouncment, getAnnouncments, updateAnnouncment } from "@/api/announcments";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const useAnnouncments = () => {
    return useQuery({
        queryKey:["announcments"],
        queryFn:getAnnouncments
    })
}

export const useAnnouncment = (id:string) => {
    return useQuery({
        queryKey: ["announcments", id],
        queryFn: () => getAnnouncment(id),
        enabled: !!id,
});
}

export const useCreateAnnouncment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['createAnnouncments'],
        mutationFn: createAnnouncment,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['announcments'],exact:true})
        }
    })
}

export const useUpdateAnnouncment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['updateAnnouncment'],
        mutationFn: updateAnnouncment,
        onSuccess: (variables) => {
            queryClient.invalidateQueries({queryKey:['announcments'],exact:true})
            queryClient.invalidateQueries({queryKey:['announcments',variables.id]})
        }
    })
}

export const useDeleteAnnouncment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['deleteAnnouncment'],
        mutationFn: deleteAnnouncment,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['announcments'],exact:true})
        }
    })
}