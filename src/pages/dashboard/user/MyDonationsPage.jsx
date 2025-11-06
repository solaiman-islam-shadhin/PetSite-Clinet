import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../../contexts/AuthContext';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';
import { TableSkeleton } from '../../../components/ui/LoadingSkeleton';
import { RefreshCw, Heart } from 'lucide-react';
import toast from 'react-hot-toast';

const MyDonationsPage = () => {
  const { user } = useAuth();
  const [refundModal, setRefundModal] = useState({ isOpen: false, donation: null });

  const { data: donations, isLoading, refetch } = useQuery({
    queryKey: ['my-donations', user?.uid],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return Array.from({ length: 8 }, (_, i) => ({
        id: i + 1,
        petName: `Pet ${i + 1}`,
        petImage: `https://images.unsplash.com/photo-${1552053831 + i}-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80`,
        amount: Math.floor(Math.random() * 200) + 25,
        donationDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        campaignOwner: `Owner ${i + 1}`,
        refundable: Math.random() > 0.3, // 70% chance of being refundable
      }));
    },
  });

  const handleRefund = async (donation) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(`Refund request for $${donation.amount} has been processed`);
      setRefundModal({ isOpen: false, donation: null });
      refetch();
    } catch (error) {
      toast.error('Failed to process refund');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Donations</h1>
        <TableSkeleton rows={5} cols={4} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Donations</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Track your donation history and manage refunds
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Donated</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${donations?.reduce((sum, d) => sum + d.amount, 0).toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
              <Heart className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Campaigns Supported</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {donations?.length || 0}
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
              <Heart className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Average Donation</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${donations?.length ? Math.round(donations.reduce((sum, d) => sum + d.amount, 0) / donations.length) : 0}
              </p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
              <Heart className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {donations?.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Heart className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No donations yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Start making a difference by donating to pet campaigns in need.
          </p>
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
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Campaign Owner
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {donations?.map((donation) => (
                  <tr key={donation.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          src={donation.petImage}
                          alt={donation.petName}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="ml-4">
                          <div className="font-medium text-gray-900 dark:text-white">
                            {donation.petName}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-lg font-semibold text-green-600 dark:text-green-400">
                        ${donation.amount}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(donation.donationDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 dark:text-white">
                        {donation.campaignOwner}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {donation.refundable ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setRefundModal({ isOpen: true, donation })}
                        >
                          <RefreshCw className="h-4 w-4 mr-1" />
                          Request Refund
                        </Button>
                      ) : (
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          Non-refundable
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Refund Confirmation Modal */}
      <Modal
        isOpen={refundModal.isOpen}
        onClose={() => setRefundModal({ isOpen: false, donation: null })}
        title="Request Refund"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Are you sure you want to request a refund for your ${refundModal.donation?.amount} donation 
            to <strong>{refundModal.donation?.petName}</strong>?
          </p>
          <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              <strong>Note:</strong> Refund requests are processed within 5-7 business days. 
              The refunded amount will be returned to your original payment method.
            </p>
          </div>
          <div className="flex space-x-4">
            <Button
              variant="outline"
              onClick={() => setRefundModal({ isOpen: false, donation: null })}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => handleRefund(refundModal.donation)}
              className="flex-1"
            >
              Request Refund
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default MyDonationsPage;