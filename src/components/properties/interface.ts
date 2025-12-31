import type { Unit } from "../units/interface";

export interface LocationDto {
    latitude: number;
    longitude: number;
    address: string;
}

export interface Property {// from entity
    id:string;
    description:string;
    name:string;
    location:LocationDto;
    photo:string;
    createdAt: Date;
    updatedAt: Date;
    landlord: {
        id:string;
        name:string;
        email:string;
    };
    admin: {
        id:string;
        name:string;
        email:string;
    };
    unit: Unit[];

}


export interface CreatePropertyInput {// from create profile dto
    admin_id?:string;
    landlord_id:string;
    description?:string;
    name:string;
    location: LocationDto;
    photo?:string;
}