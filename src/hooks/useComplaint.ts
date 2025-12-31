import { createComplaint, deleteComplaint, getComplaint, getComplaints, updateComplaint } from "@/api/complaints";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const useComplaints = () => {
    return useQuery({
        queryKey:["complaints"],
        queryFn:getComplaints
    })
}

export const useComplaint = (id:string) => {
    return useQuery({
        queryKey: ["complaints", id],
        queryFn: () => getComplaint(id),
        enabled: !!id,
});
}

export const useCreateComplaint = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['createComplaints'],
        mutationFn: createComplaint,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['complaints'],exact:true})
        }
    })
}

export const useUpdateComplaint = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['updateComplaint'],
        mutationFn: updateComplaint,
        onSuccess: (variables) => {
            queryClient.invalidateQueries({queryKey:['complaints'],exact:true})
            queryClient.invalidateQueries({queryKey:['complaints',variables.id]})
        }
    })
}

export const useDeleteComplaint = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['deleteComplaint'],
        mutationFn: deleteComplaint,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['complaints'],exact:true})
        }
    })
}