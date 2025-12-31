import { createUser, deleteUser, getUser, getUsers, updateUser } from "@/api/user";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const useUsers = () => {
    return useQuery({
        queryKey:["users"],
        queryFn:getUsers
    })
}

export const useUser = (id:string) => {
    return useQuery({
        queryKey: ["users", id],
        queryFn: () => getUser(id),
        enabled: !!id,
});
}

export const useCreateUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['createUsers'],
        mutationFn: createUser,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['users'],exact:true})
        }
    })
}

export const useUpdateUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['updateUser'],
        mutationFn: updateUser,
        onSuccess: (variables) => {
            queryClient.invalidateQueries({queryKey:['users'],exact:true})
            queryClient.invalidateQueries({queryKey:['users',variables.id]})
        }
    })
}

export const useDeleteUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['deleteUser'],
        mutationFn: deleteUser,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['users'],exact:true})
        }
    })
}