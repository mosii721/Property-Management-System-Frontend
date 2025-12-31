export interface MaintainanceRequest {// from entity
    id:string;
    description:string;
    photo:string;
    service_provider_name:string;
    service_provider_number:string;
    status: 'pending' | 'in_progress' | 'completed';
    type: 'plumbing' | 'electrical' | 'painting' | 'structural' | 'other' | 'general';
    completed_at:string;
    createdAt: Date;
    updatedAt: Date;
    tenant: {
        id:string;
        name:string;
        email:string;
        phone:string;
    };
    unit: {
        id:string;
    };
}


export interface CreateMaintainanceRequestInput {// from create profile dto
    tenant_id:string;
    unit_id:string;
    description:string;
    photo?:string;
    service_provider_name?:string;
    service_provider_number?:string;
    status: 'pending' | 'in_progress' | 'completed';
    type: 'plumbing' | 'electrical' | 'painting' | 'structural' | 'other' | 'general';
    completed_at?:string;
}