import { authStore } from "@/store/authStore";

const url = 'https://portfolio-backend-um0f.onrender.com';

export const getNewToken = async() => {
    //Reads two values from your authStore
    const refreshToken = authStore.state.data.refreshToken
    const id = authStore.state.user.id
    if(!refreshToken || !id){
        throw new Error('something is missing')
    }
    const response = await fetch(`${url}/auth/refresh?id=${id}`,{
        headers: {
      'Authorization': `Bearer ${refreshToken}`,
      'Content-Type':'application/json'
    }
    })
    const json_data = await response.json()
    console.log('json_data',json_data.accessToken)
    return json_data.accessToken
}