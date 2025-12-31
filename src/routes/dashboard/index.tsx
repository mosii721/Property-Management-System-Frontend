import { Role } from '@/constants/Role'
import { authStore } from '@/store/authStore'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/')({
    beforeLoad: () => {
        const role = authStore.state.data.user.role
        if (role === Role.ADMIN){
            throw redirect ({ to: "/dashboard/admin" })
        } else if (role === Role.LANDLORD) {
            throw redirect({ to: "/dashboard/landlord" })
        } else if (role === Role.TENANT) {
            throw redirect({ to: "/dashboard/tenant" })
         } else {
            throw redirect({ to: "/login" })
    }
    },
  component: () => null, // no UI, just redirect
})


