import { createFileRoute,Link  } from '@tanstack/react-router'
import { useTheme } from '@table-library/react-table-library/theme';
import { getTheme } from '@table-library/react-table-library/baseline';
import React, { useMemo, useState } from 'react';
import { usePagination } from '@table-library/react-table-library/pagination';
import { useSort } from '@table-library/react-table-library/sort';
import type { User } from '@/components/users/interface';
import { Edit, Trash2, UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import { CompactTable } from '@table-library/react-table-library/compact';
import { useDeleteUser, useUsers } from '@/hooks/useUser'
import TenantModal from '@/components/users/TenantModal';

export const Route = createFileRoute('/dashboard/admin/tenant')({
  component: RouteComponent,
})

function RouteComponent() {
    const {data: users = [], isLoading, error} = useUsers();
        const [search, setSearch] = useState('');
        const [editingTenant, setEditingTenant] = useState<User | null>(null);
        const [open, setOpen] = React.useState(false);
        const deleteTenantMutation = useDeleteUser();
    
        const theme = useTheme([
                getTheme(),
                {
                HeaderRow: `
                background-color: #f5f5f5;
                `,
                Row: `
                &:nth-of-type(even) {
                  background-color: #f9fafb;
                }
              `,
                }
            ])
        
            const filteredData = useMemo(() => ({
                nodes: users
                .filter((tenant) => tenant.role === 'tenant')
                .filter((tenant) => 
                `${tenant.name} ${tenant.email} ${tenant.phone} ${tenant.role}`
            .toLowerCase()
            .includes(search.toLowerCase()))
            }),[users,search])
        
            const onPaginationChange =(action:unknown,state:unknown) => {
                console.log(action,state)
            }
        
            const pagination = usePagination(filteredData,{
                state: {
                    page: 0,
                    size: 15,
                },
                onChange: onPaginationChange
            })
        
            const onSortChange = (action:unknown,state:unknown) => {
            console.log(action,state)
            }
        
            const sort = useSort(filteredData,
            {
              onChange: onSortChange,
            },
            {
              sortFns: {
                ID: (array) => array.sort((a:any, b:any) => a.id - b.id),
                NAME: (array) => array.sort((a:any, b:any) => a.name.localeCompare(b.name)),
                EMAIL: (array) => array.sort((a:any, b:any) => a.email.localeCompare(b.email)),
                PHONE: (array) => array.sort((a:any, b:any) => a.phone.localeCompare(b.phone)),
              },
            }
          );
    
           const handleEdit = (landlord:User) => {
              setEditingTenant(landlord); 
              setOpen(true);
            };
          
             const COLUMNS = [
              {
                label: 'ID',
                renderCell: (item: User) => item.id,
                sort: { sortKey: 'ID' },
              },
              {
                label: 'Name',
                renderCell: (item: User) => `${item.name}`,
                sort: { sortKey: 'NAME' },
              },
              {
                label: 'Email',
                renderCell: (item: User) => item.email,
                sort: { sortKey: 'EMAIL' },
              },
              {
                label: 'Phone',
                renderCell: (item: User) => item.phone,
                sort: { sortKey: 'PHONE' },
              },
              {
                label: 'Role',
                renderCell: (item: User) => item.role,
              },
              {
              label: 'Actions',
              renderCell: (item: User) => (
                <div className="flex flex-wrap gap-2  ">
                  <button onClick={() => handleEdit(item)} className="text-white flex items-center justify-between bg-blue-500 p-1 px-3 rounded hover:bg-blue-800 font-medium"><Edit className="w-5 h-5"/> Edit </button>
                  <button
                    onClick={() => deleteTenantMutation.mutate(item.id,{
                      onSuccess:() => {
                        console.log("Successfully deleted on server");
                        toast.success('Tenant deleted successfully')
                      },
                      onError: (error) => {
                        toast.error(`Failed to delete ${error.message}`)
                      }
                    })} 
                    className="text-white flex items-center justify-between bg-red-500  p-1 px-3 rounded hover:bg-red-800 font-medium" > <Trash2  className="w-5 h-5" /> Delete </button>
                </div>
              ),
            },
            ];
    
            if (isLoading) return <div className="p-4">isLoading....</div>;
            if (error) return <div className="p-4 text-red-600">Error loading Tenants: {error.message}</div>;
        
  return (
  <div className="p-4">
      <h1 className="text-2xl font-semibold mb-4">Tenants</h1>

      <div className="mb-4">
        <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
          Search Tenants:
        </label>
        <input
          id="search"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email, phone or role"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black focus:ring-2"
        />
      </div>

      <div className="overflow-x-auto w-full">
         <div className="min-w-[800px]">
        <CompactTable
          columns={COLUMNS}
          data={filteredData}
          theme={theme}
          pagination={pagination}
          sort={sort}
        />
      </div>
      </div>

      <div className="mt-4 flex justify-between items-center">
        <div className="text-sm text-gray-500">
          Total Pages: {pagination.state.getTotalPages(filteredData.nodes)} | Showing{' '}
          {filteredData.nodes.length} of {users.length} tenants
        </div>
        <div><Link to="/dashboard/admin/addLandlord" className="flex items-center justify-center  px-4 py-2 text-white rounded bg-blue-600 rounded hover:bg-blue-800 transition-colors"><UserPlus className="w-5 h-5" /> Add Tenant</Link></div>
        <div className="flex gap-2">
          {pagination.state.getPages(filteredData.nodes).map((_:unknown, index:number) => (
            <button
              key={index}
              onClick={() => pagination.fns.onSetPage(index)}
              className={`px-3 py-1 text-sm rounded ${
                pagination.state.page === index
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
        {open && editingTenant && (
        <TenantModal
        tenant={editingTenant }
        onClose={() => {
        setEditingTenant (null);
        setOpen(false);
    }}
  />
)}
    </div>
)
}
