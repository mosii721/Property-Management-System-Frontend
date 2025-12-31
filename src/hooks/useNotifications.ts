
import { createNotification, deleteNotification, getNotification, getNotifications, updateNotification } from "@/api/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const useNotifications = () => {
    return useQuery({
        queryKey:["notifications"],
        queryFn:getNotifications
    })
}

export const useNotification = (id:string) => {
    return useQuery({
        queryKey: ["notifications", id],
        queryFn: () => getNotification(id),
        enabled: !!id,
});
}

export const useCreateNotification = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['createNotifications'],
        mutationFn: createNotification,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['notifications'],exact:true})
        }
    })
}

export const useUpdateNotification = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['updateNotification'],
        mutationFn: updateNotification,
        onSuccess: (variables) => {
            queryClient.invalidateQueries({queryKey:['notifications'],exact:true})
            queryClient.invalidateQueries({queryKey:['notifications',variables.id]})
        }
    })
}

export const useDeleteNotification = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['deleteNotification'],
        mutationFn: deleteNotification,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['notifications'],exact:true})
        }
    })
}