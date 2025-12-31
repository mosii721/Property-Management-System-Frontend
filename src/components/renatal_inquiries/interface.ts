export interface RentalInquiry {// from entity
    id:string;
    name:string;
    email:string;
    phone:string;
    message:string;
    status: 'new' | 'viewed' | 'replied' | 'closed';
    createdAt: Date;
    updatedAt: Date;
    unit: {
        id:string;
    };
    property:{
        id:string;
        name:string;
    };

}


export interface CreateRentalInquiryInput {// from create profile dto
    unit_id:string;
    property_id:string;
    name:string;
    email:string;
    phone:string;
    message?:string;
    status: 'new' | 'viewed' | 'replied' | 'closed';
}