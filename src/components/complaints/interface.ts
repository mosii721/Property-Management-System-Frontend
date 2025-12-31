export interface Complaint {// from entity
    id:string;
    description:string;
    rating: number;
    photo:string;
    resolved_at:string;
    status: 'pending' | 'resolved';
    type:'maintenance' | 'noise' | 'garbage' | 'security' | 'rent' | 'parking' | 'other';
    createdAt:Date;
    UpdatedAt:Date;
    tenant: {
        id:string;
        name:string;
        email:string;
        phone:string;
    }
    unit: {
        id:string;
    }
    property: {
        id:string;
        name:string;
    };
}


export interface CreateComplaintInput {// from create profile dto
    tenant_id:string;
    unit_id?:string;
    property_id:string;
    description:string;
    photo?:string;
    resolved_at?:string;
    rating?: number;
    status: 'pending' | 'resolved';
    type:'maintenance' | 'noise' | 'garbage' | 'security' | 'rent' | 'parking' | 'other';
}