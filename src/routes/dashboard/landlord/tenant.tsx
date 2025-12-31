import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/landlord/tenant')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/dashboard/landlord/tenant"!</div>
}
