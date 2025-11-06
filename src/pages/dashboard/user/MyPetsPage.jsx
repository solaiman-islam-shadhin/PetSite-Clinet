import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
} from '@tanstack/react-table';
import { useAuth } from '../../../contexts/AuthContext';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';
import { TableSkeleton } from '../../../components/ui/LoadingSkeleton';
import { 
  Edit, 
  Trash2, 
  Check, 
  ChevronUp, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight,
  Plus
} from 'lucide-react';
import toast from 'react-hot-toast';

const MyPetsPage = () => {
  const { user } = useAuth();
  const [sorting, setSorting] = useState([]);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, pet: null });

  // Mock data - replace with actual API call
  const { data: petsData, isLoading, refetch } = useQuery({
    queryKey: ['my-pets', user?.uid],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        pets: Array.from({ length: 25 }, (_, i) => ({
          id: i + 1,
          name: `Pet ${i + 1}`,
          category: ['Dogs', 'Cats', 'Rabbits', 'Birds'][i % 4],
          image: `https://images.unsplash.com/photo-${1552053831 + i}-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80`,
          adopted: Math.random() > 0.7,
          dateAdded: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        })),
        total: 25,
      };
    },
  });

  const handleDelete = async (pet) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success(`${pet.name} has been deleted successfully`);
      setDeleteModal({ isOpen: false, pet: null });
      refetch();
    } catch (error) {
      toast.error('Failed to delete pet');
    }
  };

  const handleMarkAdopted = async (pet) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success(`${pet.name} has been marked as adopted!`);
      refetch();
    } catch (error) {
      toast.error('Failed to update adoption status');
    }
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'image',
        header: 'Photo',
        cell: ({ row }) => (
          <img
            src={row.original.image}
            alt={row.original.name}
            className="w-12 h-12 rounded-lg object-cover"
          />
        ),
        enableSorting: false,
      },
      {
        accessorKey: 'name',
        header: 'Pet Name',
        cell: ({ row }) => (
          <div className="font-medium text-gray-900 dark:text-white">
            {row.original.name}
          </div>
        ),
      },
      {
        accessorKey: 'category',
        header: 'Category',
        cell: ({ row }) => (
          <span className="px-2 py-1 text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full">
            {row.original.category}
          </span>
        ),
      },
      {
        accessorKey: 'adopted',
        header: 'Status',
        cell: ({ row }) => (
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            row.original.adopted
              ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
              : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
          }`}>
            {row.original.adopted ? 'Adopted' : 'Available'}
          </span>
        ),
      },
      {
        accessorKey: 'dateAdded',
        header: 'Date Added',
        cell: ({ row }) => (
          <span className="text-gray-600 dark:text-gray-400">
            {new Date(row.original.dateAdded).toLocaleDateString()}
          </span>
        ),
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {/* Navigate to edit page */}}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="danger"
              onClick={() => setDeleteModal({ isOpen: true, pet: row.original })}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            {!row.original.adopted && (
              <Button
                size="sm"
                variant="success"
                onClick={() => handleMarkAdopted(row.original)}
              >
                <Check className="h-4 w-4" />
              </Button>
            )}
          </div>
        ),
        enableSorting: false,
      },
    ],
    []
  );

  const table = useReactTable({
    data: petsData?.pets || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    state: {
      sorting,
      pagination,
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Pets</h1>
        </div>
        <TableSkeleton rows={10} cols={6} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Pets</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your listed pets and track adoption status
          </p>
        </div>
        <Link to="/dashboard/add-pet">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add New Pet
          </Button>
        </Link>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th
                      key={header.id}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                    >
                      {header.isPlaceholder ? null : (
                        <div
                          className={`flex items-center space-x-1 ${
                            header.column.getCanSort() ? 'cursor-pointer select-none' : ''
                          }`}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <span>
                            {flexRender(header.column.columnDef.header, header.getContext())}
                          </span>
                          {header.column.getCanSort() && (
                            <span className="flex flex-col">
                              <ChevronUp 
                                className={`h-3 w-3 ${
                                  header.column.getIsSorted() === 'asc' ? 'text-primary-600' : 'text-gray-400'
                                }`} 
                              />
                              <ChevronDown 
                                className={`h-3 w-3 -mt-1 ${
                                  header.column.getIsSorted() === 'desc' ? 'text-primary-600' : 'text-gray-400'
                                }`} 
                              />
                            </span>
                          )}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {table.getRowModel().rows.map(row => (
                <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="px-6 py-4 whitespace-nowrap">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {table.getPageCount() > 1 && (
          <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700 dark:text-gray-300">
                Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
                {Math.min(
                  (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                  petsData?.total || 0
                )}{' '}
                of {petsData?.total || 0} results
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Empty State */}
      {petsData?.pets.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Plus className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No pets listed yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start by adding your first pet for adoption
          </p>
          <Link to="/dashboard/add-pet">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Pet
            </Button>
          </Link>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, pet: null })}
        title="Delete Pet"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Are you sure you want to delete <strong>{deleteModal.pet?.name}</strong>? 
            This action cannot be undone.
          </p>
          <div className="flex space-x-4">
            <Button
              variant="outline"
              onClick={() => setDeleteModal({ isOpen: false, pet: null })}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => handleDelete(deleteModal.pet)}
              className="flex-1"
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default MyPetsPage;