import { createContactMessage, createProfile, deleteContactMessage, deleteProfile, getContactMessage, getContactMessages, getProfile, getProfiles, updateContactMessage, updateProfile } from "@/api/about";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";


// ====================
// PROFILE
// ====================

export const useProfiles = () => {
  return useQuery({
    queryKey: ["profiles"],
    queryFn: getProfiles,
  });
};

export const useProfile = (id: string) => {
  return useQuery({
    queryKey: ["profiles", id],
    queryFn: () => getProfile(id),
    enabled: !!id,
  });
};

export const useCreateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["createProfile"],
    mutationFn: createProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profiles"],
        exact: true,
      });
    },
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateProfile"],
    mutationFn: updateProfile,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["profiles"],
        exact: true,
      });

      queryClient.invalidateQueries({
        queryKey: ["profiles", data.id],
      });
    },
  });
};

export const useDeleteProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteProfile"],
    mutationFn: deleteProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profiles"],
        exact: true,
      });
    },
  });
};


// ====================
// CONTACT MESSAGES
// ====================

export const useContactMessages = () => {
  return useQuery({
    queryKey: ["contactMessages"],
    queryFn: getContactMessages,
  });
};

export const useContactMessage = (id: string) => {
  return useQuery({
    queryKey: ["contactMessages", id],
    queryFn: () => getContactMessage(id),
    enabled: !!id,
  });
};

export const useCreateContactMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["createContactMessage"],
    mutationFn: createContactMessage,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["contactMessages"],
        exact: true,
      });
    },
  });
};

export const useUpdateContactMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateContactMessage"],
    mutationFn: updateContactMessage,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["contactMessages"],
        exact: true,
      });

      queryClient.invalidateQueries({
        queryKey: ["contactMessages", data.id],
      });
    },
  });
};

export const useDeleteContactMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteContactMessage"],
    mutationFn: deleteContactMessage,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["contactMessages"],
        exact: true,
      });
    },
  });
};