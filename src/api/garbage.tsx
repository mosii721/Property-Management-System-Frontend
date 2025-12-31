import type { Garbage } from "@/components/garbage/interface";
import { verifyToken } from "@/util/verifyToken";

const url = 'http://localhost:5001';

export type UpdateGarbageData = {
    id:string;
    day?: string;
    time?: string;
    property_id?: string;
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

export const getGarbages = async (): Promise<Garbage[]> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/garbages`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  await handleApiResponse(response);
  return response.json();
}


export const getGarbage = async (id: string): Promise<Garbage> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/garbages/${id}`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  await handleApiResponse(response);
  return response.json();
};

export const createGarbage = async (userData: FormData): Promise<Garbage> => {
  const token = await verifyToken()
 const response = await fetch(`${url}/garbages`, {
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

export const updateGarbage = async ({ id, ...userData }: UpdateGarbageData): Promise<Garbage> => {
  console.log('Updating Garbage with ID:', id, 'Data:', userData); 
  const token = await verifyToken()
  const response = await fetch(`${url}/garbages/${id}`, {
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


export const deleteGarbage = async (id: string): Promise<void> => {
  console.log('Deleting Garbage with ID:', id);
  const token = await verifyToken()
  const response = await fetch(`${url}/garbages/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  await handleApiResponse(response);
};