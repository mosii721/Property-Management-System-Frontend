import { useProperties } from '@/hooks/useProperty'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/dashboard/admin/units')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: properties = [], isLoading, error } = useProperties()
  const [expandedProperty, setExpandedProperty] = useState<string | null>(null)

  if (isLoading) return <p className="text-center mt-10">Loading units...</p>
  if (error) return <p className="text-center text-red-500">Failed to load units</p>

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Units Managed</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {properties.map((property) => {
          const units = property.unit ?? []
          const showAll = expandedProperty === property.id
          const unitsToShow = showAll ? units : units.slice(0, 5)

          return (
            <div
              key={property.id}
              className="bg-white rounded-xl shadow-md border border-gray-200 p-6"
            >
              {/* Property Name */}
              <h2 className="text-xl font-semibold text-gray-900">
                {property.name}
              </h2>

              {/* Unit Count */}
              <p className="text-gray-700 mb-4">
                Total Units:{' '}
                <span className="font-bold">{units.length}</span>
              </p>

              {/* Units List */}
              <div className="space-y-3">
                {unitsToShow.map((unit) => (
                  <div
                    key={unit.id}
                    className="border rounded-lg p-4 bg-gray-50 flex flex-col"
                  >
                    {/* Header: Name + Status */}
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold text-gray-800">
                        {unit.unit_number}
                      </h3>

                      <span
                        className={`px-2 py-1 rounded-full text-xs font-bold ${
                          unit.status === 'occupied'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {unit.status === 'occupied' ? 'Occupied' : 'Vacant'}
                      </span>
                    </div>

                    {/* Bedroom */}
                    <p className="text-sm text-gray-700">
                      Bedrooms: <strong>{unit.bedrooms}</strong>
                    </p>

                    {/* Rent */}
                    <p className="text-sm text-gray-700">
                      Rent: <strong>KES {unit.rent}</strong>
                    </p>

                    {/* Tenant */}
                    <p className="text-sm text-gray-700">
                      Tenant:{' '}
                      <strong>
                        {unit.tenant ? unit.tenant.name : 'None'}
                      </strong>
                    </p>

                   
                  </div>
                ))}
              </div>

              {/* View More / Collapse */}
              {units.length > 5 && (
                <button
                  onClick={() =>
                    setExpandedProperty(
                      expandedProperty === property.id ? null : property.id
                    )
                  }
                  className="mt-4 w-full py-2 bg-gray-900 hover:bg-gray-950 text-white rounded-lg transition"
                >
                  {showAll ? 'Show Less Units' : 'View More Units'}
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}>

