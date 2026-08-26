import { createCertification, createEducation, deleteCertification, deleteEducation, getCertification, getCertifications, getEducation, getEducations, updateCertification, updateEducation } from "@/api/education";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";


// ====================
// EDUCATION
// ====================

export const useEducations = () => {
  return useQuery({
    queryKey: ["educations"],
    queryFn: getEducations,
  });
};

export const useEducation = (id: string) => {
  return useQuery({
    queryKey: ["educations", id],
    queryFn: () => getEducation(id),
    enabled: !!id,
  });
};

export const useCreateEducation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["createEducation"],
    mutationFn: createEducation,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["educations"],
        exact: true,
      });
    },
  });
};

export const useUpdateEducation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateEducation"],
    mutationFn: updateEducation,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["educations"],
        exact: true,
      });

      queryClient.invalidateQueries({
        queryKey: ["educations", data.id],
      });
    },
  });
};

export const useDeleteEducation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteEducation"],
    mutationFn: deleteEducation,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["educations"],
        exact: true,
      });
    },
  });
};


// ====================
// CERTIFICATIONS
// ====================

export const useCertifications = () => {
  return useQuery({
    queryKey: ["certifications"],
    queryFn: getCertifications,
  });
};

export const useCertification = (id: string) => {
  return useQuery({
    queryKey: ["certifications", id],
    queryFn: () => getCertification(id),
    enabled: !!id,
  });
};

export const useCreateCertification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["createCertification"],
    mutationFn: createCertification,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["certifications"],
        exact: true,
      });
    },
  });
};

export const useUpdateCertification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateCertification"],
    mutationFn: updateCertification,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["certifications"],
        exact: true,
      });

      queryClient.invalidateQueries({
        queryKey: ["certifications", data.id],
      });
    },
  });
};

export const useDeleteCertification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteCertification"],
    mutationFn: deleteCertification,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["certifications"],
        exact: true,
      });
    },
  });
};