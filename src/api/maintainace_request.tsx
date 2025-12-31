import type { MaintainanceRequest } from "@/components/maintainance_requests/interface";
import { verifyToken } from "@/util/verifyToken";

const url = 'http://localhost:5001';

export type UpdateMaintainanceRequestData = {
    id:string;
    tenant_id:string;
    unit_id:string;
    description:string;
    photo?:string;
    service_provider_name?:string;
    service_provider_number?:string;
    status: 'pending' | 'in_progress' | 'completed';
    type: 'plumbing' | 'electrical' | 'painting' | 'structural' | 'other' | 'general';
    completed_at?:string;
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

export const getMaintainanceRequests = async (): Promise<MaintainanceRequest[]> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/maintainance-requests`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  await handleApiResponse(response);
  return response.json();
}


export const getMaintainanceRequest = async (id: string): Promise<MaintainanceRequest> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/maintainance-requests/${id}`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  await handleApiResponse(response);
  return response.json();
};

export const createMaintainanceRequest = async (userData: FormData): Promise<MaintainanceRequest> => {
  const token = await verifyToken()
 const response = await fetch(`${url}/maintainance-requests`, {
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

export const updateMaintainanceRequest = async ({ id, ...userData }: UpdateMaintainanceRequestData): Promise<MaintainanceRequest> => {
  console.log('Updating MaintainanceRequest with ID:', id, 'Data:', userData); 
  const token = await verifyToken()
  const response = await fetch(`${url}/maintainance-requests/${id}`, {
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


export const deleteMaintainanceRequest = async (id: string): Promise<void> => {
  console.log('Deleting MaintainanceRequest with ID:', id);
  const token = await verifyToken()
  const response = await fetch(`${url}/maintainance-requests/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  await handleApiResponse(response);
};