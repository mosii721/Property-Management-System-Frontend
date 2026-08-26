import type { LoginType } from "@/components/auth/type";

const url = 'https://portfolio-backend-um0f.onrender.com';

const handleApiResponse = async (response: Response) => {
  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}: ${response.statusText}`;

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

//Sends a POST request with the user’s email & password as JSON.
export const loginFn = async (data:LoginType) => {
    const response = await fetch(`${url}/auth/login`,{
        method:'POST',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    await handleApiResponse(response); // Throws error if not OK
    return response.json(); // Only reached if response is OK
}

export const requestPasswordChangeFn = async (email:string) => {
    const response = await fetch(`${url}/auth/request_password_change`,{
      method:'POST',
      headers:{
        'Content-Type':'application/json'
      },
      body:JSON.stringify({email})
    });

    await handleApiResponse(response);
    return response.json();
}

export const verifyOtpAndUpdatePasswordFn = async (email:string, otp:string, newPassword:string) => {
  const response = await fetch(`${url}/auth/verifyOtpAndUpdatePassword`,{
    method: 'POST',
    headers:{
      'Content-Type': 'application/json'
    },
    body:JSON.stringify({email, otp, newPassword})
  })

  await handleApiResponse(response);
  return response.json();
}


