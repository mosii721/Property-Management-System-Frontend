import type { Complaint } from "@/components/complaints/interface";
import { verifyToken } from "@/util/verifyToken";

const url = 'http://localhost:5001';

export type UpdateComplaintData = {
    id:string;
    tenant_id?:string;
    unit_id?:string;
    property_id?:string;
    description?:string;
    photo?:string;
    resolved_at?:string;
    rating?: number;
    status?: 'pending' | 'resolved';
    type?:'maintenance' | 'noise' | 'garbage' | 'security' | 'rent' | 'parking' | 'other';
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

export const getComplaints = async (): Promise<Complaint[]> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/complaints`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  await handleApiResponse(response);
  return response.json();
}


export const getComplaint = async (id: string): Promise<Complaint> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/complaints/${id}`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  await handleApiResponse(response);
  return response.json();
};

export const createComplaint = async (userData: FormData): Promise<Complaint> => {
  const token = await verifyToken()
 const response = await fetch(`${url}/complaints`, {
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

export const updateComplaint = async ({ id, ...userData }: UpdateComplaintData): Promise<Complaint> => {
  console.log('Updating Complaint with ID:', id, 'Data:', userData); 
  const token = await verifyToken()
  const response = await fetch(`${url}/complaints/${id}`, {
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


export const deleteComplaint = async (id: string): Promise<void> => {
  console.log('Deleting Complaint with ID:', id);
  const token = await verifyToken()
  const response = await fetch(`${url}/complaints/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  await handleApiResponse(response);
};