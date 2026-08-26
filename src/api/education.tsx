import type { Certification, CreateCertificationInput, CreateEducationInput, Education } from '@/components/education/interface'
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
   EDUCATION
========================================================= */

export type UpdateEducationData = {
  id: string
  institution?: string
  degree?: string
  start_date?: string
  end_date?: string
}


// Get all educations
export const getEducations = async (): Promise<Education[]> => {

  const response = await fetch(`${url}/educations`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Get one education
export const getEducation = async (id: string): Promise<Education> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/educations/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Create education
export const createEducation = async ( educationData: CreateEducationInput): Promise<Education> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/educations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(educationData),
  })

  await handleApiResponse(response)

  return response.json()
}


// Update education
export const updateEducation = async ({id, ...educationData}: UpdateEducationData): Promise<Education> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/educations/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(educationData),
  })

  await handleApiResponse(response)

  return response.json()
}


// Delete education
export const deleteEducation = async (id: string): Promise<void> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/educations/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)
}


/* =========================================================
   CERTIFICATIONS
========================================================= */

export interface UpdateCertificationData {
  id: string;
  name?: string;
  issuer?:string;
  issue_date?:string;
  credential_link?:string;
}

// Get all certifications
export const getCertifications = async (): Promise<Certification[]> => {

  const response = await fetch(`${url}/certifications`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Get one certification
export const getCertification = async (id: string): Promise<Certification> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/certifications/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Create certification
export const createCertification = async (certificationData: CreateCertificationInput): Promise<Certification> => {
    const token = await verifyToken()
  const response = await fetch(`${url}/certifications`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(certificationData),
  })

  await handleApiResponse(response)

  return response.json()
}

export const updateCertification = async ({id,...certificationData}: UpdateCertificationData): Promise<Certification> => {
  const token = await verifyToken();

  const response = await fetch(`${url}/certifications/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(certificationData),
  });

  await handleApiResponse(response);

  return response.json();
};


// Delete certification
export const deleteCertification = async (id: string): Promise<void> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/certifications/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)
}