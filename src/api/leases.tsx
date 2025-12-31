import type { Lease } from "@/components/leases/interface";
import { verifyToken } from "@/util/verifyToken";

const url = 'http://localhost:5001';

export type UpdateLeaseData = {
    id:string;
    tenant_id?:string;
    unit_id?:string;
    property_id?:string;
    start_date?:string;
    end_date?:string;
    status?: 'active' | 'pending' | 'terminated';
    rent_amount?:number;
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

export const getLeases = async (): Promise<Lease[]> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/leases`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  await handleApiResponse(response);
  return response.json();
}


export const getLease = async (id: string): Promise<Lease> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/leases/${id}`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  await handleApiResponse(response);
  return response.json();
};

export const createLease = async (userData: FormData): Promise<Lease> => {
  const token = await verifyToken()
 const response = await fetch(`${url}/leases`, {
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

export const updateLease = async ({ id, ...userData }: UpdateLeaseData): Promise<Lease> => {
  console.log('Updating Lease with ID:', id, 'Data:', userData); 
  const token = await verifyToken()
  const response = await fetch(`${url}/leases/${id}`, {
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


export const deleteLease = async (id: string): Promise<void> => {
  console.log('Deleting Lease with ID:', id);
  const token = await verifyToken()
  const response = await fetch(`${url}/leases/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  await handleApiResponse(response);
};