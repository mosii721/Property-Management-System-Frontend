export interface Profile {
  id: string;
  email: string;
  name: string;
  title: string;
  phone: string;
  bio?: string;
  profile_photo?: string;
  location?: string;
  github: string;
  linkedln?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProfileInput {
  email: string;
  name: string;
  title: string;
  phone: string;
  bio?: string;
  profile_photo?: string;
  location?: string;
  github: string;
  linkedln?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateContactMessageInput {
  name: string;
  email: string;
  message: string;
}