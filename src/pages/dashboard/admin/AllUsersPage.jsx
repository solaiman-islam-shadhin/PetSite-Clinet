import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';
import { TableSkeleton } from '../../../components/ui/LoadingSkeleton';
import { Shield, Ban, Search } from 'lucide-react';
import toast from 'react-hot-toast';

const AllUsersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [makeAdminModal, setMakeAdminModal] = useState({ isOpen: false, user: null });

  const { data: users, isLoading, refetch } = useQuery({
    queryKey: ['all-users'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return Array.from({ length: 50 }, (_, i) => ({
        id: i + 1,
        name: `User ${i + 1}`,
        email: `user${i + 1}@example.com`,
        photoURL: `https://images.unsplash.com/photo-${1494790108755 + i}-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80`,
        role: Math.random() > 0.9 ? 'admin' : 'user',
        joinDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
        status: Math.random() > 0.95 ? 'banned' : 'active',
        petsListed: Math.floor(Math.random() * 10),
        donationsGiven: Math.floor(Math.random() * 500),
      }));
    },
  });

  const handleMakeAdmin = async (user) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(`${user.name} has been made an admin`);
      setMakeAdminModal({ isOpen: false, user: null });
      refetch();
    } catch (error) {
      toast.error('Failed to update user role');
    }
  };

  const handleBanUser = async (user) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(`${user.name} has been ${user.status === 'banned' ? 'unbanned' : 'banned'}`);
      refetch();
    } catch (error) {
      toast.error('Failed to update user status');
    }
  };

  const filteredUsers = users?.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">All Users</h1>
        <TableSkeleton rows={10} cols={6} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">All Users</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage user accounts and permissions
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Activity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Join Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={user.photoURL}
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="ml-4">
                        <div className="font-medium text-gray-900 dark:text-white">
                          {user.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      user.role === 'admin'
                        ? 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      user.status === 'active'
                        ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                        : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                    <div>{user.petsListed} pets listed</div>
                    <div>${user.donationsGiven} donated</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                    {new Date(user.joinDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {user.role !== 'admin' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setMakeAdminModal({ isOpen: true, user })}
                        >
                          <Shield className="h-4 w-4 mr-1" />
                          Make Admin
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant={user.status === 'banned' ? 'success' : 'danger'}
                        onClick={() => handleBanUser(user)}
                      >
                        <Ban className="h-4 w-4 mr-1" />
                        {user.status === 'banned' ? 'Unban' : 'Ban'}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Make Admin Confirmation Modal */}
      <Modal
        isOpen={makeAdminModal.isOpen}
        onClose={() => setMakeAdminModal({ isOpen: false, user: null })}
        title="Make Admin"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Are you sure you want to make <strong>{makeAdminModal.user?.name}</strong> an administrator? 
            This will give them full access to the admin dashboard and all management features.
          </p>
          <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              <strong>Warning:</strong> Admin privileges cannot be easily revoked. 
              Make sure you trust this user with administrative access.
            </p>
          </div>
          <div className="flex space-x-4">
            <Button
              variant="outline"
              onClick={() => setMakeAdminModal({ isOpen: false, user: null })}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={() => handleMakeAdmin(makeAdminModal.user)}
              className="flex-1"
            >
              Make Admin
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AllUsersPage;