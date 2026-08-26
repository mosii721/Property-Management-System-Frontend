import type { CreateExperienceInput, CreateSkillsInput, Experience, Skill } from '@/components/experience/interface'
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


/* =========================================================
   EXPERIENCE
========================================================= */

export type UpdateExperienceData = {
    id: string
    company?:string;
    role?:string;
    start_date?: string;
    end_date?: string;
    description?: string;
}


// Get all experiences
export const getExperiences = async (): Promise<Experience[]> => {

  const response = await fetch(`${url}/experiences`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Get one experience
export const getExperience = async (id: string): Promise<Experience> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/experiences/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Create experience
export const createExperience = async ( experienceData: CreateExperienceInput): Promise<Experience> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/experiences`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(experienceData),
  })

  await handleApiResponse(response)

  return response.json()
}


// Update experience
export const updateExperience = async ({id, ...experienceData}: UpdateExperienceData): Promise<Experience> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/experiences/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(experienceData),
  })

  await handleApiResponse(response)

  return response.json()
}


// Delete experience
export const deleteExperience = async (id: string): Promise<void> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/experiences/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)
}


/* =========================================================
    SKILLS
========================================================= */

export interface UpdateSkillData {
    id: string;
    name?: string;
    Category?: string;
    level?: string;
}

// Get all skills
export const getSkills = async (): Promise<Skill[]> => {

  const response = await fetch(`${url}/skills`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Get one skill
export const getSkill = async (id: string): Promise<Skill> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/skills/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Create skill
export const createSkill = async (skillData: CreateSkillsInput): Promise<Skill> => {
    const token = await verifyToken()
  const response = await fetch(`${url}/skills`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(skillData),
  })

  await handleApiResponse(response)

  return response.json()
}

export const updateSkill = async ({id,...skillData}: UpdateSkillData): Promise<Skill> => {
  const token = await verifyToken();

  const response = await fetch(`${url}/skills/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(skillData),
  });

  await handleApiResponse(response);

  return response.json();
};


// Delete skill
export const deleteSkill = async (id: string): Promise<void> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/skills/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)
}