import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';
import { TableSkeleton } from '../../../components/ui/LoadingSkeleton';
import { Edit, Trash2, Pause, Play, Search } from 'lucide-react';
import toast from 'react-hot-toast';

const AllDonationsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, campaign: null });

  const { data: campaigns, isLoading, refetch } = useQuery({
    queryKey: ['all-donations-admin'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return Array.from({ length: 75 }, (_, i) => ({
        id: i + 1,
        petName: `Pet ${i + 1}`,
        petImage: `https://images.unsplash.com/photo-${1552053831 + i}-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80`,
        maxAmount: Math.floor(Math.random() * 5000) + 1000,
        donatedAmount: Math.floor(Math.random() * 3000),
        owner: `Owner ${Math.floor(i / 5) + 1}`,
        paused: Math.random() > 0.8,
        lastDate: new Date(Date.now() + Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      }));
    },
  });

  const handleDelete = async (campaign) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(`Campaign for ${campaign.petName} has been deleted`);
      setDeleteModal({ isOpen: false, campaign: null });
      refetch();
    } catch (error) {
      toast.error('Failed to delete campaign');
    }
  };

  const handleTogglePause = async (campaign) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(`Campaign ${campaign.paused ? 'resumed' : 'paused'} successfully`);
      refetch();
    } catch (error) {
      toast.error('Failed to update campaign status');
    }
  };

  const filteredCampaigns = campaigns?.filter(campaign =>
    campaign.petName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.owner.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const totalRaised = campaigns?.reduce((sum, c) => sum + c.donatedAmount, 0) || 0;
  const activeCampaigns = campaigns?.filter(c => !c.paused).length || 0;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">All Donation Campaigns</h1>
        <TableSkeleton rows={10} cols={7} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">All Donation Campaigns</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage all donation campaigns across the platform
          </p>
        </div>
      </div>

      {/* Stats and Search */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search campaigns by pet name or owner..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              ${totalRaised.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Raised</div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {activeCampaigns}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Active Campaigns</div>
          </div>
        </div>
      </div>

      {/* Campaigns Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Pet
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Owner
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Goal
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Progress
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  End Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredCampaigns.map((campaign) => {
                const progressPercentage = Math.min((campaign.donatedAmount / campaign.maxAmount) * 100, 100);
                const daysLeft = Math.ceil((new Date(campaign.lastDate) - new Date()) / (1000 * 60 * 60 * 24));
                
                return (
                  <tr key={campaign.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          src={campaign.petImage}
                          alt={campaign.petName}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="ml-4">
                          <div className="font-medium text-gray-900 dark:text-white">
                            {campaign.petName}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {campaign.owner}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      ${campaign.maxAmount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-1">
                        <div
                          className="bg-primary-600 h-2 rounded-full"
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        ${campaign.donatedAmount.toLocaleString()} ({Math.round(progressPercentage)}%)
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        campaign.paused
                          ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                          : daysLeft <= 0
                          ? 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                          : 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                      }`}>
                        {campaign.paused ? 'Paused' : daysLeft <= 0 ? 'Ended' : 'Active'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      {new Date(campaign.lastDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleTogglePause(campaign)}
                        >
                          {campaign.paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => setDeleteModal({ isOpen: true, campaign })}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, campaign: null })}
        title="Delete Campaign"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Are you sure you want to delete the donation campaign for <strong>{deleteModal.campaign?.petName}</strong>? 
            This action cannot be undone.
          </p>
          <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg p-4">
            <p className="text-sm text-red-800 dark:text-red-200">
              <strong>Warning:</strong> This will permanently delete the campaign and all associated data. 
              Donors will be notified and refunds may need to be processed manually.
            </p>
          </div>
          <div className="flex space-x-4">
            <Button
              variant="outline"
              onClick={() => setDeleteModal({ isOpen: false, campaign: null })}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => handleDelete(deleteModal.campaign)}
              className="flex-1"
            >
              Delete Campaign
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AllDonationsPage;