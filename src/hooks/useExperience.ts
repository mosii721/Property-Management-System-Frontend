import { createExperience, createSkill, deleteExperience, deleteSkill, getExperience, getExperiences, getSkill, getSkills, updateExperience, updateSkill } from "@/api/experience";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";


// ====================
// EXPERIENCE
// ====================

export const useExperiences = () => {
  return useQuery({
    queryKey: ["experiences"],
    queryFn: getExperiences,
  });
};

export const useExperience = (id: string) => {
  return useQuery({
    queryKey: ["experiences", id],
    queryFn: () => getExperience(id),
    enabled: !!id,
  });
};

export const useCreateExperience = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["createExperience"],
    mutationFn: createExperience,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["experiences"],
        exact: true,
      });
    },
  });
};

export const useUpdateExperience = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateExperience"],
    mutationFn: updateExperience,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["experiences"],
        exact: true,
      });

      queryClient.invalidateQueries({
        queryKey: ["experiences", data.id],
      });
    },
  });
};

export const useDeleteExperience = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteExperience"],
    mutationFn: deleteExperience,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["experiences"],
        exact: true,
      });
    },
  });
};


// ====================
// SKILLS
// ====================

export const useSkills = () => {
  return useQuery({
    queryKey: ["skills"],
    queryFn: getSkills,
  });
};

export const useSkill = (id: string) => {
  return useQuery({
    queryKey: ["skills", id],
    queryFn: () => getSkill(id),
    enabled: !!id,
  });
};

export const useCreateSkill = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["createSkill"],
    mutationFn: createSkill,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["skills"],
        exact: true,
      });
    },
  });
};

export const useUpdateSkill = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateSkill"],
    mutationFn: updateSkill,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["skills"],
        exact: true,
      });

      queryClient.invalidateQueries({
        queryKey: ["skills", data.id],
      });
    },
  });
};

export const useDeleteSkill = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteSkill"],
    mutationFn: deleteSkill,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["skills"],
        exact: true,
      });
    },
  });
};