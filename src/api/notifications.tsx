import type { Notification } from "@/components/notifications/interface";
import { verifyToken } from "@/util/verifyToken";

const url = 'http://localhost:5001';

export type UpdateNotificationData = {
    id:string;
    user_id?:string;
    message?:string;
    is_read?:boolean;
    type?: 'payment' | 'maintenance' | 'general' | 'announcement' | 'complaint' | 'garbage' | 'other';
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

export const getNotifications = async (): Promise<Notification[]> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/notifications`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  await handleApiResponse(response);
  return response.json();
}


export const getNotification = async (id: string): Promise<Notification> => {
  const token = await verifyToken()
  const response = await fetch(`${url}/notifications/${id}`,{
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  await handleApiResponse(response);
  return response.json();
};

export const createNotification = async (userData: FormData): Promise<Notification> => {
  const token = await verifyToken()
 const response = await fetch(`${url}/notifications`, {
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

export const updateNotification = async ({ id, ...userData }: UpdateNotificationData): Promise<Notification> => {
  console.log('Updating Notification with ID:', id, 'Data:', userData); 
  const token = await verifyToken()
  const response = await fetch(`${url}/notifications/${id}`, {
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


export const deleteNotification = async (id: string): Promise<void> => {
  console.log('Deleting Notification with ID:', id);
  const token = await verifyToken()
  const response = await fetch(`${url}/notifications/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  await handleApiResponse(response);
};