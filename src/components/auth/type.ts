import type { Role } from "@/constants/Role";


export interface LoginType {
    email:string;
    password:string;
}

export interface LoginResponse{
    isVerified:boolean;
    data:{
    tokens:{
        access_token:string;
        refresh_token:string;
    }
    user:{
        id:string;
        email:string;
        role:Role;
        active:boolean;
    }
}
}