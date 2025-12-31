import { loginFn, requestPasswordChangeFn, verifyOtpAndUpdatePasswordFn } from "@/api/login"
import type { LoginResponse, LoginType } from "@/components/auth/type"
import { authActions } from "@/store/authStore"
import { useMutation } from "@tanstack/react-query"

export const useLoginHook = () => {
    return useMutation<LoginResponse,Error,LoginType>({
        mutationKey:['login'],
        mutationFn: loginFn,
        onSuccess: (data) => {
            console.log('response from login',data)
            authActions.saveUser(data)
        },
        onError:(error) => {
            console.error(error)
        }
    })
}

export const useRequestPasswordChange = () => {
    return useMutation({
        mutationKey:['requestPasswordChange'],
        mutationFn: (email:string) => requestPasswordChangeFn(email),
        onSuccess: (data) => {
            console.log('OTP sent successfully',data)
        },
        onError: (error:any) => {
            console.error("Error",error)
        }
    })
}

export const useVerifyOtpAndUpdatePassword = () => {
    return useMutation({
        mutationKey:['verifyOtpAndUpdatePassword'],
        mutationFn: ({ email, otp, newPassword}:{ email:string; otp:string; newPassword:string}) => verifyOtpAndUpdatePasswordFn(email, otp, newPassword),
        onSuccess: (data) => {
            console.log('Password updated successfully',data)
        },
        onError: (error:any) => {
            console.error("Error",error)
        }
    })
}