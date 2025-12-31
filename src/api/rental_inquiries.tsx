import type { RentalInquiry } from "@/components/renatal_inquiries/interface";
import { verifyToken } from "@/util/verifyToken";

const url = 'http://localhost:5001';

export type UpdateRentalInquiryData = {
    id:string;
    unit_id?:string;
    property_id?:string;
    name?:string;
    email?:string;
    phone?:string;
    message?:string;
    status?: 'new' | 'viewed' | 'replied' | 'closed';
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

export const getRentalInquiries = async (): Promise<RentalInquiry[]> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/rental-inquiries`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  await handleApiResponse(response);
  return response.json();
}


export const getRentalInquiry = async (id: string): Promise<RentalInquiry> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/rental-inquiries/${id}`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  await handleApiResponse(response);
  return response.json();
};

export const createRentalInquiry = async (userData: FormData): Promise<RentalInquiry> => {
  const token = await verifyToken()
 const response = await fetch(`${url}/rental-inquiries`, {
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

export const updateRentalInquiry = async ({ id, ...userData }: UpdateRentalInquiryData): Promise<RentalInquiry> => {
  console.log('Updating RentalInquiry with ID:', id, 'Data:', userData); 
  const token = await verifyToken()
  const response = await fetch(`${url}/rental-inquiries/${id}`, {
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


export const deleteRentalInquiry = async (id: string): Promise<void> => {
  console.log('Deleting RentalInquiry with ID:', id);
  const token = await verifyToken()
  const response = await fetch(`${url}/rental-inquiries/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  await handleApiResponse(response);
};