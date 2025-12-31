import { useProperties } from '@/hooks/useProperty'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/admin/properties')({
  component: RouteComponent,
})

function RouteComponent() {
  const {data: properties = [], isLoading,error} = useProperties();
  if (isLoading) return <p className="p-8 text-gray-600">Loading properties...</p>;
  if (error) return <p className="p-8 text-red-600">Failed to load properties.</p>;
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">All Properties</h2>

      <div className="flex flex-wrap gap-6">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white border border-gray-200 rounded-xl shadow-sm w-full sm:w-[45%] lg:w-[25%] overflow-hidden"
          >
            {/* Top Image */}
            <div className="w-full h-50 bg-gray-200">
              <img
                src={property.photo || "https://placehold.co/600x400/1e1e1e/FFFFFF?text=No+Image"}
                alt={property.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Bottom Details */}
            <div className="p-5 flex flex-col gap-3">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {property.name}
                </h3>
                <p className="text-gray-500 text-sm">
                  {property.location.address}
                </p>
              </div>

              {/* Landlord */}
              <div className="flex items-center gap-3 mt-2">
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 font-bold text-lg">
                  {property.landlord?.name?.charAt(0).toUpperCase() ?? "U"}
                </div>

                <div>
                  <p className="text-gray-800 font-medium">
                    {property.landlord?.name ?? "Unknown Landlord"}
                  </p>
                  <p className="text-gray-500 text-sm">Landlord</p>
                </div>
              </div>

              {/* Units */}
              <div className="flex justify-between mt-4 text-gray-700">
              {/* Units */}
              <div className="flex flex-col items-center flex-1">
                <span className="font-semibold text-5xl">
                  {property.unit?.length ?? 0}
                </span>
                <span className="text-sm">Units</span>
              </div>

              {/* Occupied */}
              <div className="flex flex-col items-center flex-1">
                <span className="font-semibold text-5xl">
                  {property.unit?.filter(u => u.status === "occupied").length ?? 0}
                </span>
                <span className="text-sm">Occupied</span>
              </div>
            </div>


              {/* View Button */}
              <button className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-all duration-200">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

