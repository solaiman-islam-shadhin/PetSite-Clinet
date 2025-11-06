import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useAuth } from '../../../contexts/AuthContext';
import Modal from '../../../components/ui/Modal';
import Button from '../../../components/ui/Button';
import { DollarSign, CreditCard, Heart } from 'lucide-react';
import toast from 'react-hot-toast';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const schema = yup.object({
  amount: yup.number()
    .min(1, 'Minimum donation is $1')
    .max(10000, 'Maximum donation is $10,000')
    .required('Donation amount is required'),
});

const DonationForm = ({ donation, onClose }) => {
  const { user } = useAuth();
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      amount: 25,
    },
  });

  const watchedAmount = watch('amount');

  const quickAmounts = [10, 25, 50, 100, 250];

  const onSubmit = async (data) => {
    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);

    try {
      const cardElement = elements.getElement(CardElement);

      // Create payment method
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          name: user.displayName,
          email: user.email,
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock successful payment
      const donationData = {
        donationId: donation.id,
        petName: donation.petName,
        amount: data.amount,
        donorName: user.displayName,
        donorEmail: user.email,
        paymentMethodId: paymentMethod.id,
        timestamp: new Date().toISOString(),
      };

      console.log('Donation processed:', donationData);
      
      toast.success(`Thank you for your $${data.amount} donation to help ${donation.petName}!`);
      onClose();
    } catch (error) {
      console.error('Payment error:', error);
      toast.error(error.message || 'Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Donation Summary */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
        <div className="flex items-center space-x-4">
          <img
            src={donation?.petImage}
            alt={donation?.petName}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Help {donation?.petName}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Your donation will help provide medical care and support
            </p>
          </div>
        </div>
      </div>

      {/* Quick Amount Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Select Amount
        </label>
        <div className="grid grid-cols-5 gap-2 mb-4">
          {quickAmounts.map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => {
                const event = { target: { name: 'amount', value: amount } };
                register('amount').onChange(event);
              }}
              className={`p-3 text-sm font-medium rounded-lg border transition-colors ${
                watchedAmount === amount
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              ${amount}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Amount */}
      <div>
        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Custom Amount
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <DollarSign className="h-5 w-5 text-gray-400" />
          </div>
          <input
            {...register('amount', { valueAsNumber: true })}
            type="number"
            min="1"
            max="10000"
            step="1"
            className="input-field pl-10"
            placeholder="Enter amount"
          />
        </div>
        {errors.amount && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.amount.message}
          </p>
        )}
      </div>

      {/* Payment Information */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Payment Information
        </label>
        <div className="border border-gray-300 dark:border-gray-600 rounded-lg p-4 bg-white dark:bg-gray-800">
          <CardElement options={cardElementOptions} />
        </div>
      </div>

      {/* Donation Summary */}
      <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
            Total Donation:
          </span>
          <span className="text-lg font-bold text-blue-900 dark:text-blue-100">
            ${watchedAmount || 0}
          </span>
        </div>
        <p className="text-xs text-blue-700 dark:text-blue-300 mt-2">
          100% of your donation goes directly to help {donation?.petName}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          className="flex-1"
          disabled={processing}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          loading={processing}
          disabled={!stripe || processing}
          className="flex-1"
        >
          <Heart className="h-4 w-4 mr-2" />
          {processing ? 'Processing...' : `Donate $${watchedAmount || 0}`}
        </Button>
      </div>
    </form>
  );
};

const DonationModal = ({ isOpen, onClose, donation }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Make a Donation"
      size="md"
    >
      <Elements stripe={stripePromise}>
        <DonationForm donation={donation} onClose={onClose} />
      </Elements>
    </Modal>
  );
};

export default DonationModal;