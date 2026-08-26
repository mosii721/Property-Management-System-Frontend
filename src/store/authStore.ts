import type { LoginResponse } from "@/components/auth/type";
import { Store } from "@tanstack/store";
import { toast } from "sonner";


//initial shape of authentication state (no tokens, empty user, not verified)
const initialStorage:LoginResponse ={
    isVerified: false,
    data: {
        accessToken: '',
        refreshToken: '',
    },
    user: {
        id: '',
        email: '',
    }
}

//Creates a global store instance (authStore) seeded with initialStorage
export const authStore = new Store<LoginResponse>(initialStorage)

export const authActions = {
    //saveUser accepts a LoginResponse (presumably from the server after login).
    saveUser: (data:LoginResponse) => {
        //Creates a payload with isVerified: true and stores it both in the in-memory authStore and in localStorage under 'auth'.
        const payload: LoginResponse = {
            isVerified:true,
            data: data.data,
            user: data.user
        }

        authStore.setState(payload)
        localStorage.setItem('auth',JSON.stringify(payload))
    },
    //deleteUser resets the store to initialStorage and removes saved auth from localStorage
    deleteUser: () => {
        authStore.setState(initialStorage)
        localStorage.removeItem('auth')
    },

    //try to restore a previous login session from localStorage.
    initializeUser: () => {
        const userData = localStorage.getItem('auth')
        if (!userData) return

        try{
            //to turn the data back into an object from a string it back into an object again.
            const jsonData = JSON.parse(userData)

           // This checks whether the data is valid.If any critical part is missing, it’s treated as invalid.
            if(
                !jsonData.data?.accessToken ||
                !jsonData.data?.refreshToken
            ){
                throw new Error('Invalid user data')
            }

            //Updates the global store (authStore) with the valid data — this means the user stays logged in when you reload the page.
            authStore.setState(jsonData)
        } catch (err) {
            console.error('Failed to initialize user:', err)
            toast.error('No existing user')
            localStorage.removeItem('auth')
            authStore.setState(initialStorage)
        }
    }
}