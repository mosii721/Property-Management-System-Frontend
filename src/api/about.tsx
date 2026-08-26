
import type { ContactMessage, CreateContactMessageInput, CreateProfileInput, Profile } from '@/components/about/interface'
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
   PROFILE
========================================================= */

export type UpdateProfileData = {
  id: string
  email?: string
  name?: string
  title?: string
  bio?: string
  profile_photo?: string
  location?: string
  github?: string
  linkedln?: string
}


// Get all profiles
export const getProfiles = async (): Promise<Profile[]> => {

  const response = await fetch(`${url}/profiles`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Get one profile
export const getProfile = async (id: string): Promise<Profile> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/profiles/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Create profile
export const createProfile = async ( profileData: CreateProfileInput): Promise<Profile> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/profiles`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(profileData),
  })

  await handleApiResponse(response)

  return response.json()
}


// Update profile
export const updateProfile = async ({id, ...profileData}: UpdateProfileData): Promise<Profile> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/profiles/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(profileData),
  })

  await handleApiResponse(response)

  return response.json()
}


// Delete profile
export const deleteProfile = async (id: string): Promise<void> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/profiles/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)
}


/* =========================================================
   CONTACT MESSAGES
========================================================= */

export interface UpdateContactMessageData {
  id: string;
  name?: string;
  email?: string;
  message?: string;
}

// Get all contact messages
export const getContactMessages = async (): Promise<ContactMessage[]> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/contact-messages`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)

  return response.json()
}


// Get one contact message
export const getContactMessage = async (id: string,): Promise<ContactMessage> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/contact-messages/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)

  return response.json()
}


export const createContactMessage = async (contactData: CreateContactMessageInput): Promise<ContactMessage> => {
  const response = await fetch(`${url}/contact-messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(contactData),
  })

  await handleApiResponse(response)

  return response.json()
}

export const updateContactMessage = async ({id,...contactData}: UpdateContactMessageData): Promise<ContactMessage> => {
  const token = await verifyToken();

  const response = await fetch(`${url}/contact-messages/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(contactData),
  });

  await handleApiResponse(response);

  return response.json();
};


// Delete contact message
export const deleteContactMessage = async (id: string,): Promise<void> => {
  const token = await verifyToken()

  const response = await fetch(`${url}/contact-messages/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  })

  await handleApiResponse(response)
}