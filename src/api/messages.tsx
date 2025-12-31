import type { Message } from "@/components/messages/interface";
import { verifyToken } from "@/util/verifyToken";

const url = 'http://localhost:5001';

export type UpdateMessageData = {
    id:string;
    sender_id?:string;
    receiver_id?:string;
    content?:string;
    photo?:string;
    is_read?:boolean;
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

export const getMessages = async (): Promise<Message[]> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/messages`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  await handleApiResponse(response);
  return response.json();
}


export const getMessage = async (id: string): Promise<Message> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/messages/${id}`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  await handleApiResponse(response);
  return response.json();
};

export const createMessage = async (userData: FormData): Promise<Message> => {
  const token = await verifyToken()
 const response = await fetch(`${url}/messages`, {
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

export const updateMessage = async ({ id, ...userData }: UpdateMessageData): Promise<Message> => {
  console.log('Updating Message with ID:', id, 'Data:', userData); 
  const token = await verifyToken()
  const response = await fetch(`${url}/messages/${id}`, {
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


export const deleteMessage = async (id: string): Promise<void> => {
  console.log('Deleting Message with ID:', id);
  const token = await verifyToken()
  const response = await fetch(`${url}/messages/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  await handleApiResponse(response);
};