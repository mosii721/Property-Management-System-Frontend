
import { createRentalInquiry, deleteRentalInquiry, getRentalInquiries, getRentalInquiry, updateRentalInquiry } from "@/api/rental_inquiries";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const useRentalInquiries = () => {
    return useQuery({
        queryKey:["rentalInquiries"],
        queryFn:getRentalInquiries
    })
}

export const useRentalInquiry = (id:string) => {
    return useQuery({
        queryKey: ["rentalInquiries", id],
        queryFn: () => getRentalInquiry(id),
        enabled: !!id,
});
}

export const useCreateRentalInquiry = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['createRentalInquiries'],
        mutationFn: createRentalInquiry,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['rentalInquiries'],exact:true})
        }
    })
}

export const useUpdateRentalInquiry = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['updateRentalInquiry'],
        mutationFn: updateRentalInquiry,
        onSuccess: (variables) => {
            queryClient.invalidateQueries({queryKey:['rentalInquiries'],exact:true})
            queryClient.invalidateQueries({queryKey:['rentalInquiries',variables.id]})
        }
    })
}

export const useDeleteRentalInquiry = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey:['deleteRentalInquiry'],
        mutationFn: deleteRentalInquiry,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['rentalInquiries'],exact:true})
        }
    })
}