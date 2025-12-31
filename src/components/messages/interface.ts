export interface Message {// from entity
    id:string;
    content:string;
    photo:string;
    is_read:boolean;
    createdAt: Date;
    updatedAt: Date;
    sender: {
        id:string;
        name:string;
        email:string;
    };
    receiver: {
        id:string;
        name:string;
        email:string;
    };
}


export interface CreateMessageInput {// from create profile dto
    sender_id:string;
    receiver_id:string;
    content:string;
    photo?:string;
    is_read:boolean;
}