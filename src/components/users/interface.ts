export interface User {// from entity
    id: string; 
    name: string;
    phone: string;
    email: string;
    role: 'tenant' | 'admin' | 'landlord'; // More specific typing
    profile_photo?:string;
    createdAt: string;
    updatedAt: string;
    password: string;
    active: boolean;
    otpCode:string | null;
    otpExpiry: Date | null;
}

export interface CreateUserInput {// from create profile dto
    name: string;
    phone: string;
    email: string;
    password: string;
    role: 'tenant' | 'admin' | 'landlord';
    profile_photo?:string;
    active: boolean;
}