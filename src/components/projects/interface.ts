export interface Project{
    id: string;
    title:string;
    description: string;
    type: 'backend' | 'frontend' | 'fullstack' | 'machine_learning' | 'other';
    github_link:string;
    live_link?:string;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateProjectInput {
    title:string;
    description: string;
    type: 'backend' | 'frontend' | 'fullstack' | 'machine_learning' | 'other';
    github_link:string;
    live_link?:string;
}

