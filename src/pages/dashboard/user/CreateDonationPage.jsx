import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import ReactQuill from 'react-quill';
import { useAuth } from '../../../contexts/AuthContext';
import { uploadImage } from '../../../utils/imageUpload';
import Button from '../../../components/ui/Button';
import { Camera, Upload, X, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';

const schema = yup.object({
  maxAmount: yup.number()
    .min(100, 'Minimum goal amount is $100')
    .max(50000, 'Maximum goal amount is $50,000')
    .required('Goal amount is required'),
  lastDate: yup.date()
    .min(new Date(), 'End date must be in the future')
    .required('Campaign end date is required'),
  shortDescription: yup.string()
    .max(200, 'Short description must be less than 200 characters')
    .required('Short description is required'),
  longDescription: yup.string().required('Detailed description is required'),
});

const CreateDonationPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    watch,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const watchShortDescription = watch('shortDescription', '');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const onSubmit = async (data) => {
    if (!imageFile) {
      toast.error('Please select a pet image');
      return;
    }

    try {
      setUploading(true);
      
      const imageUrl = await uploadImage(imageFile);
      
      const campaignData = {
        petImage: imageUrl,
        maxAmount: data.maxAmount,
        lastDate: data.lastDate,
        shortDescription: data.shortDescription,
        longDescription: data.longDescription,
        owner: {
          id: user.uid,
          name: user.displayName,
          email: user.email,
        },
        donatedAmount: 0,
        paused: false,
        createdAt: new Date().toISOString(),
      };

      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Donation campaign created:', campaignData);
      
      toast.success('Donation campaign created successfully!');
      navigate('/dashboard/my-donation-campaigns');
    } catch (error) {
      console.error('Error creating campaign:', error);
      toast.error('Failed to create campaign. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create Donation Campaign</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Start a fundraising campaign to help a pet in need
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Pet Image Upload */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Pet Photo
          </h2>
          
          <div className="flex flex-col items-center">
            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Pet preview"
                  className="w-64 h-64 object-cover rounded-lg shadow-md"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="w-64 h-64 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400 mb-2">Upload pet photo</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    JPG, PNG up to 5MB
                  </p>
                </div>
              </div>
            )}
            
            <label className="mt-4 cursor-pointer">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
              <div className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                <Upload className="h-4 w-4 mr-2" />
                {imagePreview ? 'Change Photo' : 'Upload Photo'}
              </div>
            </label>
          </div>
        </div>

        {/* Campaign Details */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Campaign Details
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Goal Amount *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <DollarSign className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  {...register('maxAmount', { valueAsNumber: true })}
                  type="number"
                  min="100"
                  max="50000"
                  className="input-field pl-10"
                  placeholder="5000"
                />
              </div>
              {errors.maxAmount && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.maxAmount.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Campaign End Date *
              </label>
              <input
                {...register('lastDate')}
                type="date"
                min={new Date().toISOString().split('T')[0]}
                className="input-field"
              />
              {errors.lastDate && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.lastDate.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Campaign Description
          </h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Short Description * ({watchShortDescription?.length || 0}/200)
              </label>
              <textarea
                {...register('shortDescription')}
                rows={3}
                className="input-field resize-none"
                placeholder="Brief description of why you need donations (max 200 characters)"
                maxLength={200}
              />
              {errors.shortDescription && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.shortDescription.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Detailed Description *
              </label>
              <Controller
                name="longDescription"
                control={control}
                render={({ field }) => (
                  <ReactQuill
                    {...field}
                    theme="snow"
                    placeholder="Provide detailed information about the pet's situation, medical needs, and how the donations will be used..."
                    className="bg-white dark:bg-gray-700 rounded-lg"
                  />
                )}
              />
              {errors.longDescription && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.longDescription.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/dashboard/my-donation-campaigns')}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={isSubmitting || uploading}
            disabled={!imageFile}
          >
            Create Campaign
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateDonationPage;