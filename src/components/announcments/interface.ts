export interface Announcment {// from entity
    id:string;
    title:string;
    content:string;
    createdAt: Date;
    updatedAt: Date;
    creator: {
        id:string;
        name:string;
        email:string;
    }
    property: {
        id:string;
        name:string;
    }
}


export interface CreateAnnouncmentInput {// from create profile dto
    title:string;
    content:string;
    created_by:string;
    property_id:string;
}