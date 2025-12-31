export interface Garbage {// from entity
    id: string;
    day: string; 
    time: string;
    createdAt: Date;
    updatedAt: Date;
    property: {
        id:string;
        name:string;
    }
}


export interface CreateGarbageInput {// from create profile dto
    day: string;
    time: string;
    property_id: string;
}