import { authStore } from '@/store/authStore'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/')({
  beforeLoad: () => {
    const { isVerified } = authStore.state

    if (!isVerified) {
      throw redirect({ to: '/login' })
    }
  },

  component: () => null,
})