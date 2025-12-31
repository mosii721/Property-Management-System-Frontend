import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/admin/addLandlord')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/dashboard/admin/addLandlord"!</div>
}
