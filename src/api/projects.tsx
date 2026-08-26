import type { CreateProjectInput, Project } from '@/components/projects/interface'
import { verifyToken } from '@/util/verifyToken'

const url = 'https://portfolio-backend-um0f.onrender.com'

const handleApiResponse = async (response: Response) => {
  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}: ${response.statusText}`

    try {
      const contentType = response.headers.get('content-type')

      if (contentType && contentType.includes('application/json')) {
        const errorData = await response.json()
        errorMessage =
          errorData.message ||
          errorData.error ||
          errorMessage
      } else {
        const errorText = await response.text()

        if (errorText) {
          errorMessage = errorText
        }
      }
    } catch (parseError) {
      console.warn('Failed to parse error response:', parseError)
    }

    throw new Error(errorMessage)
  }

  return response
}


export type UpdateProjectData = {
    id: string
    title?:string;
    description?: string;
    image?: string;
    github_link?:string;
    live_link?:string;
}


// Get all projects
export const getProjects = async (): Promise<Project[]> => {

  const response = await fetch(`${url}/projects`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Get one project
export const getProject = async (id: string): Promise<Project> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/projects/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Create project
export const createProject = async ( projectData: CreateProjectInput): Promise<Project> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/projects`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(projectData),
  })

  await handleApiResponse(response)

  return response.json()
}


// Update project
export const updateProject = async ({id, ...projectData}: UpdateProjectData): Promise<Project> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/projects/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(projectData),
  })

  await handleApiResponse(response)

  return response.json()
}


// Delete project
export const deleteProject = async (id: string): Promise<void> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/projects/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)
}
