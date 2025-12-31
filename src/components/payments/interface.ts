export interface Payment {// from entity
    id:string;
    transactionId: string;
    amount:number;
    status: 'pending' | 'completed' | 'failed';
    method: 'credit_card' | 'bank_transfer' | 'paypal' | 'cash' | 'check' | 'other' | 'mpesa';
    createdAt: Date;
    updatedAt: Date;
    lease : {
        id:string;
    };
    tenant : {
        id:string;
        name:string;
        email:string;
        phone:string;
    };
    landlord : {
        id:string;
        name:string;
        email:string;
        phone:string;
    };
    property : {
        id:string;
        name:string;
        email:string;
        phone:string;
    };
}


export interface CreatePaymentInput {// from create profile dto
    tenant_id?:string;
    lease_id?:string;
    landlord_id?:string;
    property_id?:string;
    transactionId: string;
    amount:number;
    status: 'pending' | 'completed' | 'failed';
    method: 'credit_card' | 'bank_transfer' | 'paypal' | 'cash' | 'check' | 'other' | 'mpesa';
}