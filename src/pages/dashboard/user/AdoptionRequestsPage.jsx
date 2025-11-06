import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../../contexts/AuthContext';
import Button from '../../../components/ui/Button';
import { TableSkeleton } from '../../../components/ui/LoadingSkeleton';
import { Check, X, Mail, Phone, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

const AdoptionRequestsPage = () => {
  const { user } = useAuth();

  // Mock data - replace with actual API call
  const { data: requests, isLoading, refetch } = useQuery({
    queryKey: ['adoption-requests', user?.uid],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return Array.from({ length: 8 }, (_, i) => ({
        id: i + 1,
        petName: `Pet ${i + 1}`,
        petImage: `https://images.unsplash.com/photo-${1552053831 + i}-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80`,
        requesterName: `Adopter ${i + 1}`,
        requesterEmail: `adopter${i + 1}@example.com`,
        requesterPhone: `+1 (555) ${String(Math.floor(Math.random() * 900) + 100)}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
        requesterAddress: `${Math.floor(Math.random() * 999) + 1} Main St, City, State`,
        requestDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'pending',
      }));
    },
  });

  const handleAccept = async (request) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(`Adoption request for ${request.petName} accepted!`);
      refetch();
    } catch (error) {
      toast.error('Failed to accept request');
    }
  };

  const handleReject = async (request) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(`Adoption request for ${request.petName} rejected`);
      refetch();
    } catch (error) {
      toast.error('Failed to reject request');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Adoption Requests</h1>
        <TableSkeleton rows={5} cols={4} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Adoption Requests</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Review and manage adoption requests for your pets
        </p>
      </div>

      {requests?.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Mail className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No adoption requests yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            When people are interested in adopting your pets, their requests will appear here.
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {requests?.map((request) => (
            <div key={request.id} className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <img
                    src={request.petImage}
                    alt={request.petName}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Adoption Request for {request.petName}
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <Mail className="h-4 w-4 mr-2" />
                        <span className="font-medium">{request.requesterName}</span>
                        <span className="mx-2">•</span>
                        <span>{request.requesterEmail}</span>
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <Phone className="h-4 w-4 mr-2" />
                        <span>{request.requesterPhone}</span>
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span>{request.requesterAddress}</span>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-500">
                        Requested on {new Date(request.requestDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="success"
                    onClick={() => handleAccept(request)}
                  >
                    <Check className="h-4 w-4 mr-1" />
                    Accept
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleReject(request)}
                  >
                    <X className="h-4 w-4 mr-1" />
                    Reject
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdoptionRequestsPage;