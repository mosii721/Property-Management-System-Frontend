import type { Lease } from "../leases/interface";

export interface Unit {// from entity
    id:string;
    unit_number:string;
    description:string;
    rent:number;
    bedrooms:number;
    photo:string;
    bathrooms:number;
    square_feet:number;
    status:'vacant' | 'occupied' | 'maintenance';
    createdAt: Date;
    updatedAt: Date;
    property: {
        id:string;
        name:string;
    };
    tenant: {
        id:string;
        name:string;
        email:string;
    };
    lease:Lease[],

}


export interface CreateUnitInput {// from create profile dto
    property_id:string;
    tenant_id?:string
    unit_number:string;
    description:string;
    rent:number;
    bedrooms:number;
    photo?:string;
    bathrooms:number;
    square_feet:number;
    status:'vacant' | 'occupied' | 'maintenance';
}