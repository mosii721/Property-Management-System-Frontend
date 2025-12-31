import { createFileRoute } from '@tanstack/react-router'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Bell, Home, Users, Building2, DollarSign, PlusCircle, FileText, UserPlus, FileSignature } from "lucide-react";

export const Route = createFileRoute('/dashboard/landlord/')({
  component: RouteComponent,
})

function RouteComponent() {
  const revenueData = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 3000 },
  { month: "Mar", revenue: 5000 },
  { month: "Apr", revenue: 4500 },
  { month: "May", revenue: 6000 },
  { month: "Jun", revenue: 7000 },
];

const occupancyData = [
  { name: "Occupied", value: 80 },
  { name: "Unoccupied", value: 20 },
];

const COLORS = ["#22c55e", "#ef4444"]; // green/red

const notifications = [
    { id: 1, message: 'New tenant registered: John Doe' },
    { id: 2, message: 'Payment received for property #23' },
    { id: 3, message: 'Maintenance request approved' },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, Landlord 👋</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-2xl shadow flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-full">
            <Users className="text-blue-500" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Tenants</p>
            <h3 className="text-xl font-bold text-gray-800">24</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-full">
            <Building2 className="text-green-500" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Units</p>
            <h3 className="text-xl font-bold text-gray-800">48</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow flex items-center gap-4">
          <div className="p-3 bg-purple-100 rounded-full">
            <Home className="text-purple-500" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Properties</p>
            <h3 className="text-xl font-bold text-gray-800">6</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow flex items-center gap-4">
          <div className="p-3 bg-yellow-100 rounded-full">
            <DollarSign className="text-yellow-500" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Revenue</p>
            <h3 className="text-xl font-bold text-gray-800">$32,400</h3>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Line Chart */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            Revenue Overview
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3b82f6"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Occupancy Pie Chart */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            Occupancy Rate
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={occupancyData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {occupancyData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-4 text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-500 rounded-full" /> Occupied
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full" /> Unoccupied
            </span>
          </div>
        </div>
      </div>

      {/* Notifications & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notifications */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="text-blue-500" />
            <h2 className="text-lg font-semibold text-gray-700">
              Notifications
            </h2>
          </div>
           <div className="space-y-3">
            {notifications.map(note => (
              <div key={note.id} className="p-3 bg-gray-50 rounded-xl border border-gray-100 hover:bg-gray-100 transition-colors">
                {note.message}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <button className="flex flex-col items-center bg-gray-100 hover:bg-gray-200 rounded-xl p-3 transition-all">
              <Home />
              <span className="text-xs mt-1">Add Property</span>
            </button>
            <button className="flex flex-col items-center bg-gray-100 hover:bg-gray-200 rounded-xl p-3 transition-all">
              <FileText />
              <span className="text-xs mt-1">Add Announcement</span>
            </button>
            <button className="flex flex-col items-center bg-gray-100 hover:bg-gray-200 rounded-xl p-3 transition-all">
              <UserPlus />
              <span className="text-xs mt-1">Add Tenant</span>
            </button>
            <button className="flex flex-col items-center bg-gray-100 hover:bg-gray-200 rounded-xl p-3 transition-all">
              <FileSignature />
              <span className="text-xs mt-1">Add Lease</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
