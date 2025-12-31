import type { Payment } from "@/components/payments/interface";
import { verifyToken } from "@/util/verifyToken";

const url = 'http://localhost:5001';

export type UpdatePaymentData = {
    id:string;
    tenant_id?:string;
    lease_id?:string;
    landlord_id?:string;
    property_id?:string;
    transactionId?: string;
    amount?:number;
    status?: 'pending' | 'completed' | 'failed';
    method?: 'credit_card' | 'bank_transfer' | 'paypal' | 'cash' | 'check' | 'other' | 'mpesa';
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

export const getPayments = async (): Promise<Payment[]> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/payments`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  await handleApiResponse(response);
  return response.json();
}


export const getPayment = async (id: string): Promise<Payment> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/payments/${id}`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  await handleApiResponse(response);
  return response.json();
};

export const createPayment = async (userData: FormData): Promise<Payment> => {
  const token = await verifyToken()
 const response = await fetch(`${url}/payments`, {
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

export const updatePayment = async ({ id, ...userData }: UpdatePaymentData): Promise<Payment> => {
  console.log('Updating Payment with ID:', id, 'Data:', userData); 
  const token = await verifyToken()
  const response = await fetch(`${url}/payments/${id}`, {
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


export const deletePayment = async (id: string): Promise<void> => {
  console.log('Deleting Payment with ID:', id);
  const token = await verifyToken()
  const response = await fetch(`${url}/payments/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  await handleApiResponse(response);
};