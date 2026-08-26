export interface Experience{
    id: string;
    company:string;
    role:string;
    start_date: string;
    end_date?: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateExperienceInput {
    company: string;
    role: string;
    start_date: string;
    end_date?: string;
    description: string;
}

export interface Skill {
    id: string;
    name: string;
    Category?: string;
    level?:string;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateSkillsInput {
    name: string;
    Category?: string;
    level?: string;
}