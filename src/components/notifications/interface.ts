export interface Notification {// from entity
    id:string;
    message:string;
    is_read:boolean;
    type: 'payment' | 'maintenance' | 'general' | 'announcement' | 'complaint' | 'garbage' | 'other';
    createdAt: Date;
    updatedAt: Date;
    user: {
        id:string;
        name:string;
        email:string;
    }
}


export interface CreateNotificationInput {// from create profile dto
    user_id:string;
    message:string;
    is_read:boolean;
    type: 'payment' | 'maintenance' | 'general' | 'announcement' | 'complaint' | 'garbage' | 'other';
}