import type { Announcment } from "@/components/announcments/interface";
import { verifyToken } from "@/util/verifyToken";

const url = 'http://localhost:5001';

export type UpdateAnnouncmentData = {
    id:string;
    title?:string;
    content?:string;
    created_by?:string;
    property_id?:string;
}

const handleApiResponse = async (response: Response) => {
    if(!response.ok){
        let errorMessage = `Request failed with status ${response.status} : ${response.statusText}`;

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

export const getAnnouncments = async (): Promise<Announcment[]> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/announcments`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  await handleApiResponse(response);
  return response.json();
}


export const getAnnouncment = async (id: string): Promise<Announcment> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/announcments/${id}`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  await handleApiResponse(response);
  return response.json();
};

export const createAnnouncment = async (userData: FormData): Promise<Announcment> => {
  const token = await verifyToken()
 const response = await fetch(`${url}/announcments`, {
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

export const updateAnnouncment = async ({ id, ...userData }: UpdateAnnouncmentData): Promise<Announcment> => {
  console.log('Updating Announcment with ID:', id, 'Data:', userData); 
  const token = await verifyToken()
  const response = await fetch(`${url}/announcments/${id}`, {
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


export const deleteAnnouncment = async (id: string): Promise<void> => {
  console.log('Deleting User with ID:', id);
  const token = await verifyToken()
  const response = await fetch(`${url}/announcments/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  await handleApiResponse(response);
};