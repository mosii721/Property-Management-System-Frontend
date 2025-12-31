import { getNewToken } from "@/api/refreshToken";
import { authActions, authStore } from "@/store/authStore";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
    exp: number //expiry timestamp (in seconds)
    [key: string]: any//means “other fields may exist.
}

const checkTokenExpired = (token:string) => {
    try{
        const decode = jwtDecode<JwtPayload>(token)//Decode the token payload to read the exp field.
        const now = Math.floor(Date.now() / 1000)//Get the current time in seconds.
        return decode.exp < now//Compare: if exp < now, the token is expired → return true.
    } catch (error) {
        return true
    }
}

export const verifyToken = async() => {
    const tokens = authStore.state.data.tokens
    if(!tokens.access_token || !tokens.refresh_token){
        authActions.deleteUser()
        return null
    }

    const isTokenExpired = checkTokenExpired(tokens.access_token)
    if(!isTokenExpired){
        console.log('token expired',isTokenExpired)
        return tokens.access_token
    }

    try{
        // get a new access token
        const newToken = await getNewToken()
        console.log('new access token',newToken)
        // assign again to the store the new token
        authStore.state.data.tokens.access_token = newToken
        return newToken
    }catch (error) {
    authActions.deleteUser()
    console.error('error from getting tokens',error)
  }
}