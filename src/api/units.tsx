import type { Unit } from "@/components/units/interface";
import { verifyToken } from "@/util/verifyToken";

const url = 'http://localhost:5001';

export type UpdateUnitData = {
    id:string;
    property_id?:string;
    tenant_id?:string
    unit_number?:string;
    description?:string;
    rent?:number;
    bedrooms?:number;
    photo?:string;
    bathrooms?:number;
    square_feet?:number;
    status?:'vacant' | 'occupied' | 'maintenance';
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

export const getUnits = async (): Promise<Unit[]> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/units`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  await handleApiResponse(response);
  return response.json();
}


export const getUnit = async (id: string): Promise<Unit> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/units/${id}`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  await handleApiResponse(response);
  return response.json();
};

export const createUnit = async (userData: FormData): Promise<Unit> => {
  const token = await verifyToken()
 const response = await fetch(`${url}/units`, {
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

export const updateUnit = async ({ id, ...userData }: UpdateUnitData): Promise<Unit> => {
  console.log('Updating Unit with ID:', id, 'Data:', userData); 
  const token = await verifyToken()
  const response = await fetch(`${url}/units/${id}`, {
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


export const deleteUnit = async (id: string): Promise<void> => {
  console.log('Deleting Unit with ID:', id);
  const token = await verifyToken()
  const response = await fetch(`${url}/units/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  await handleApiResponse(response);
};