import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';
import { TableSkeleton } from '../../../components/ui/LoadingSkeleton';
import { Plus, Edit, Pause, Play, Eye, Users } from 'lucide-react';
import toast from 'react-hot-toast';

const MyDonationCampaignsPage = () => {
  const { user } = useAuth();
  const [donatorsModal, setDonatorsModal] = useState({ isOpen: false, campaign: null });

  const { data: campaigns, isLoading, refetch } = useQuery({
    queryKey: ['my-donation-campaigns', user?.uid],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return Array.from({ length: 5 }, (_, i) => ({
        id: i + 1,
        petName: `Pet ${i + 1}`,
        petImage: `https://images.unsplash.com/photo-${1552053831 + i}-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80`,
        maxAmount: Math.floor(Math.random() * 5000) + 1000,
        donatedAmount: Math.floor(Math.random() * 3000),
        paused: Math.random() > 0.7,
        lastDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        donators: Array.from({ length: Math.floor(Math.random() * 10) + 1 }, (_, j) => ({
          id: j + 1,
          name: `Donor ${j + 1}`,
          amount: Math.floor(Math.random() * 200) + 10,
          date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
        })),
      }));
    },
  });

  const handleTogglePause = async (campaign) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(`Campaign ${campaign.paused ? 'resumed' : 'paused'} successfully`);
      refetch();
    } catch (error) {
      toast.error('Failed to update campaign status');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Donation Campaigns</h1>
        <TableSkeleton rows={5} cols={5} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Donation Campaigns</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your fundraising campaigns and track donations
          </p>
        </div>
        <Link to="/dashboard/create-donation">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Campaign
          </Button>
        </Link>
      </div>

      {campaigns?.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Plus className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No campaigns created yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start your first fundraising campaign to help pets in need
          </p>
          <Link to="/dashboard/create-donation">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Campaign
            </Button>
          </Link>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Pet
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Goal Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Progress
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {campaigns?.map((campaign) => {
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
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              Ends: {new Date(campaign.lastDate).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          ${campaign.maxAmount.toLocaleString()}
                        </div>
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
                            variant="outline"
                            onClick={() => setDonatorsModal({ isOpen: true, campaign })}
                          >
                            <Users className="h-4 w-4" />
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
      )}

      {/* Donators Modal */}
      <Modal
        isOpen={donatorsModal.isOpen}
        onClose={() => setDonatorsModal({ isOpen: false, campaign: null })}
        title={`Donors for ${donatorsModal.campaign?.petName}`}
        size="lg"
      >
        <div className="space-y-4">
          {donatorsModal.campaign?.donators.map((donor) => (
            <div key={donor.id} className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {donor.name}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {new Date(donor.date).toLocaleDateString()}
                </p>
              </div>
              <div className="text-lg font-semibold text-primary-600 dark:text-primary-400">
                ${donor.amount}
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
};

export default MyDonationCampaignsPage;