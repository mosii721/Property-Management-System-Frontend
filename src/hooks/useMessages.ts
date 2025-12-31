
import { createMessage, deleteMessage, getMessage, getMessages, updateMessage } from "@/api/messages";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const useMessages = () => {
    return useQuery({
        queryKey:["messages"],
        queryFn:getMessages
    })
}

export const useMessage = (id:string) => {
    return useQuery({
        queryKey: ["messages", id],
        queryFn: () => getMessage(id),
        enabled: !!id,
});
}

export const useCreateMessage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['createMessages'],
        mutationFn: createMessage,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['messages'],exact:true})
        }
    })
}

export const useUpdateMessage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['updateMessage'],
        mutationFn: updateMessage,
        onSuccess: (variables) => {
            queryClient.invalidateQueries({queryKey:['messages'],exact:true})
            queryClient.invalidateQueries({queryKey:['messages',variables.id]})
        }
    })
}

export const useDeleteMessage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['deleteMessage'],
        mutationFn: deleteMessage,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['messages'],exact:true})
        }
    })
}