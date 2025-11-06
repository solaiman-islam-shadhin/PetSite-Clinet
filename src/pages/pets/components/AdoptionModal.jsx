import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '../../../contexts/AuthContext';
import Modal from '../../../components/ui/Modal';
import Button from '../../../components/ui/Button';
import { Phone, MapPin, User, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

const schema = yup.object({
  phone: yup.string().required('Phone number is required'),
  address: yup.string().required('Address is required'),
});

const AdoptionModal = ({ isOpen, onClose, pet }) => {
  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      userName: user?.displayName || '',
      email: user?.email || '',
    },
  });

  const onSubmit = async (data) => {
    try {
      // Simulate API call to submit adoption request
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const adoptionData = {
        petId: pet.id,
        petName: pet.name,
        petImage: pet.image,
        userName: user.displayName,
        email: user.email,
        phone: data.phone,
        address: data.address,
        submittedAt: new Date().toISOString(),
      };

      console.log('Adoption request submitted:', adoptionData);
      
      toast.success(`Adoption request for ${pet.name} submitted successfully!`);
      reset();
      onClose();
    } catch (error) {
      console.error('Adoption request error:', error);
      toast.error('Failed to submit adoption request. Please try again.');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Adopt ${pet?.name}`}
      size="md"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Pet Information Display */}
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="flex items-center space-x-4">
            <img
              src={pet?.image}
              alt={pet?.name}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {pet?.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {pet?.breed} • {pet?.age}
              </p>
            </div>
          </div>
        </div>

        {/* User Information (Read-only) */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Your Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={user?.displayName || ''}
                disabled
                className="input-field pl-10 bg-gray-100 dark:bg-gray-600 cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="input-field pl-10 bg-gray-100 dark:bg-gray-600 cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Phone Number *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-gray-400" />
              </div>
              <input
                {...register('phone')}
                type="tel"
                className="input-field pl-10"
                placeholder="Enter your phone number"
              />
            </div>
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Address *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 pt-3 pointer-events-none">
                <MapPin className="h-5 w-5 text-gray-400" />
              </div>
              <textarea
                {...register('address')}
                rows={3}
                className="input-field pl-10 resize-none"
                placeholder="Enter your full address"
              />
            </div>
            {errors.address && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.address.message}
              </p>
            )}
          </div>
        </div>

        {/* Information Note */}
        <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            <strong>Note:</strong> Your adoption request will be sent to the pet owner. 
            They will contact you using the information provided above to discuss the adoption process.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={isSubmitting}
            className="flex-1"
          >
            Submit Request
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AdoptionModal;