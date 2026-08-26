export interface Education{
  id: string;
  institution:string;
  degree:string;
  start_date: string;
  end_date?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEducationInput {
  institution: string;
  degree: string;
  start_date: string;
  end_date?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer:string;
  issue_date:string;
  credential_link:string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCertificationInput {
  name: string;
  issuer:string;
  issue_date:string;
  credential_link:string;
}