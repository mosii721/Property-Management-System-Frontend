export const Role = {
    ADMIN : 'admin',
    LANDLORD : 'landlord',
    TENANT : 'tenant',
} as const

export type Role = typeof Role[keyof typeof Role  ]