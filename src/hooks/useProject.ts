
import { createProject, deleteProject, getProject, getProjects, updateProject } from "@/api/projects";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";


export const useProjects = () => {
  return useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });
};

export const useProject = (id: string) => {
  return useQuery({
    queryKey: ["projects", id],
    queryFn: () => getProject(id),
    enabled: !!id,
  });
};

export const useCreateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["createProject"],
    mutationFn: createProject,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
        exact: true,
      });
    },
  });
};

export const useUpdateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateProject"],
    mutationFn: updateProject,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
        exact: true,
      });

      queryClient.invalidateQueries({
        queryKey: ["projects", data.id],
      });
    },
  });
};

export const useDeleteProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteProject"],
    mutationFn: deleteProject,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
        exact: true,
      });
    },
  });
};
