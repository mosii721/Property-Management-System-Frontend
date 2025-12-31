export interface Lease {// from entity
    id:string;
    start_date:string;
    end_date:string;
    status: 'active' | 'pending' | 'terminated';
    rent_amount:number;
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
    property : {
        id:string;
        name:string;
    };
    payment: {
        id:string;
    };
}


export interface CreateLeaseInput {// from create profile dto
    tenant_id:string;
    unit_id:string;
    property_id?:string;
    start_date:string;
    end_date?:string;
    status: 'active' | 'pending' | 'terminated';
    rent_amount:number;
}