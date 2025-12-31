import type { User } from "@/components/users/interface";
import { verifyToken } from "@/util/verifyToken";


const url = 'http://localhost:5001';

export type UpdateUserData = {
    id: string; 
    name?: string;
    phone?: string;
    email?: string;
    role?: 'tenant' | 'admin' | 'landlord'; // More specific typing
    profile_photo?:string;
    password?: string;
    active?: boolean;
    otpCode?:string | null;
    otpExpiry?: Date | null;
};

const handleApiResponse = async (response: Response) => {
  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}: ${response.statusText}`;

    try {
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const errorData = await response.json();
        errorMessage = errorData.message || errorData.error || errorMessage;
      } else {
        const errorText = await response.text();
        if (errorText) {
          errorMessage = errorText;
        }
      }
    } catch (parseError) {
      console.warn('Failed to parse error response:', parseError);
    }

    throw new Error(errorMessage);
  }
  return response;
};

export const getUsers = async (): Promise<User[]> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/users`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  await handleApiResponse(response);
  return response.json();
}


export const getUser = async (id: string): Promise<User> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/users/${id}`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  await handleApiResponse(response);
  return response.json();
};

export const createUser = async (userData: FormData): Promise<User> => {
  const token = await verifyToken()
 const response = await fetch(`${url}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(userData),
  });

  await handleApiResponse(response);
  return response.json();
};

export const updateUser = async ({ id, ...userData }: UpdateUserData): Promise<User> => {
  console.log('Updating User with ID:', id, 'Data:', userData); 
  const token = await verifyToken()
  const response = await fetch(`${url}/users/${id}`, {
    method: 'PATCH', 
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(userData),
  });

  await handleApiResponse(response);
  return response.json();
};


export const deleteUser = async (id: string): Promise<void> => {
  console.log('Deleting User with ID:', id);
  const token = await verifyToken()
  const response = await fetch(`${url}/users/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  await handleApiResponse(response);
};

