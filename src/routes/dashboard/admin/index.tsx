import { createFileRoute } from '@tanstack/react-router'
import { Home, Users, DollarSign, Building, Bell } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export const Route = createFileRoute('/dashboard/admin/')({
  component: RouteComponent,
})

function RouteComponent() {
   const chartData = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 5000 },
    { name: 'Apr', revenue: 4500 },
    { name: 'May', revenue: 6000 },
  ]

  const notifications = [
    { id: 1, message: 'New tenant registered: John Doe' },
    { id: 2, message: 'Payment received for property #23' },
    { id: 3, message: 'Maintenance request approved' },
  ]

  return (
    <div className="p-6 space-y-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600">Welcome back, Admin 👋</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Property Card */}
        <div className="bg-white shadow-md rounded-2xl border border-gray-200 p-6 flex justify-between items-center">
          <div>
            <p className="text-gray-500">Total Properties</p>
            <h2 className="text-2xl font-bold text-gray-800">56</h2>
          </div>
          <Building className="text-cyan-600" size={36} />
        </div>

        {/* Tenants */}
        <div className="bg-white shadow-md rounded-2xl border border-gray-200 p-6 flex justify-between items-center">
          <div>
            <p className="text-gray-500">Tenants</p>
            <h2 className="text-2xl font-bold text-gray-800">120</h2>
          </div>
          <Users className="text-cyan-600" size={36} />
        </div>

        {/* Landlords */}
        <div className="bg-white shadow-md rounded-2xl border border-gray-200 p-6 flex justify-between items-center">
          <div>
            <p className="text-gray-500">Landlords</p>
            <h2 className="text-2xl font-bold text-gray-800">24</h2>
          </div>
          <Home className="text-cyan-600" size={36} />
        </div>

        {/* Revenue */}
        <div className="bg-white shadow-md rounded-2xl border border-gray-200 p-6 flex justify-between items-center">
          <div>
            <p className="text-gray-500">Revenue</p>
            <h2 className="text-2xl font-bold text-gray-800">$12,400</h2>
          </div>
          <DollarSign className="text-cyan-600" size={36} />
        </div>
      </div>

      {/* Notifications + Chart */}
      <div className="flex flex-col gap-8">
        {/* Notifications */}
        <div className="bg-white shadow-md rounded-2xl border border-gray-200 p-4 lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="text-cyan-600" />
            <h2 className="font-semibold text-gray-800">Recent Notifications</h2>
          </div>
          <div className="space-y-3">
            {notifications.map(note => (
              <div key={note.id} className="p-3 bg-gray-50 rounded-xl border border-gray-100 hover:bg-gray-100 transition-colors">
                {note.message}
              </div>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white shadow-md rounded-2xl border border-gray-200 p-4 lg:col-span-2">
          <h2 className="font-semibold text-gray-800 mb-4">Revenue Overview</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#06b6d4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
