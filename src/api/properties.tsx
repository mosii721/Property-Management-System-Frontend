
import type { Property } from "@/components/properties/interface";
import { verifyToken } from "@/util/verifyToken";

const url = 'http://localhost:5001';

export type UpdatePropertyData = {
    id:string;
    admin_id?:string;
    landlord_id?:string;
    description?:string;
    name?:string;
    location: {
        latitude: number;
        longitude: number;
        address: string;
    }
    photo?:string;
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

export const getProperties = async (): Promise<Property[]> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/properties`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  await handleApiResponse(response);
  return response.json();
}


export const getProperty = async (id: string): Promise<Property> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/properties/${id}`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  await handleApiResponse(response);
  return response.json();
};

export const createProperty = async (userData: FormData): Promise<Property> => {
  const token = await verifyToken()
 const response = await fetch(`${url}/properties`, {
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

export const updateProperty = async ({ id, ...userData }: UpdatePropertyData): Promise<Property> => {
  console.log('Updating Property with ID:', id, 'Data:', userData); 
  const token = await verifyToken()
  const response = await fetch(`${url}/properties/${id}`, {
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


export const deleteProperty = async (id: string): Promise<void> => {
  console.log('Deleting Property with ID:', id);
  const token = await verifyToken()
  const response = await fetch(`${url}/properties/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  await handleApiResponse(response);
};