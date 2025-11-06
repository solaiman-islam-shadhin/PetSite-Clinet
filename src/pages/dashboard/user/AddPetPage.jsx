import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import Select from 'react-select';
import { useAuth } from '../../../contexts/AuthContext';
import { uploadImage } from '../../../utils/imageUpload';
import Button from '../../../components/ui/Button';
import { Camera, Upload, X } from 'lucide-react';
import toast from 'react-hot-toast';

const schema = yup.object({
  name: yup.string().required('Pet name is required'),
  age: yup.string().required('Pet age is required'),
  category: yup.object().required('Pet category is required'),
  location: yup.string().required('Location is required'),
  shortDescription: yup.string()
    .max(200, 'Short description must be less than 200 characters')
    .required('Short description is required'),
  longDescription: yup.string().required('Long description is required'),
});

const AddPetPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const categoryOptions = [
    { value: 'dogs', label: 'Dogs' },
    { value: 'cats', label: 'Cats' },
    { value: 'rabbits', label: 'Rabbits' },
    { value: 'birds', label: 'Birds' },
    { value: 'fish', label: 'Fish' },
    { value: 'others', label: 'Others' },
  ];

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
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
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
      
      // Upload image
      const imageUrl = await uploadImage(imageFile);
      
      // Prepare pet data
      const petData = {
        name: data.name,
        age: data.age,
        category: data.category.value,
        location: data.location,
        shortDescription: data.shortDescription,
        longDescription: data.longDescription,
        image: imageUrl,
        owner: {
          id: user.uid,
          name: user.displayName,
          email: user.email,
        },
        adopted: false,
        dateAdded: new Date().toISOString(),
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Pet added:', petData);
      
      toast.success('Pet added successfully!');
      navigate('/dashboard/my-pets');
    } catch (error) {
      console.error('Error adding pet:', error);
      toast.error('Failed to add pet. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['link'],
      ['clean']
    ],
  };

  const quillFormats = [
    'header', 'bold', 'italic', 'underline',
    'list', 'bullet', 'link'
  ];

  const customSelectStyles = {
    control: (provided, state) => ({
      ...provided,
      borderColor: state.isFocused ? '#ed7420' : '#d1d5db',
      boxShadow: state.isFocused ? '0 0 0 2px rgba(237, 116, 32, 0.2)' : 'none',
      '&:hover': {
        borderColor: '#ed7420',
      },
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected ? '#ed7420' : state.isFocused ? '#fef7ee' : 'white',
      color: state.isSelected ? 'white' : '#374151',
    }),
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Add New Pet</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Fill in the details below to list your pet for adoption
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

        {/* Basic Information */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Basic Information
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Pet Name *
              </label>
              <input
                {...register('name')}
                type="text"
                className="input-field"
                placeholder="Enter pet's name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Age *
              </label>
              <input
                {...register('age')}
                type="text"
                className="input-field"
                placeholder="e.g., 2 years, 6 months"
              />
              {errors.age && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.age.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Category *
              </label>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={categoryOptions}
                    styles={customSelectStyles}
                    placeholder="Select pet category"
                    className="react-select-container"
                    classNamePrefix="react-select"
                  />
                )}
              />
              {errors.category && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.category.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Location *
              </label>
              <input
                {...register('location')}
                type="text"
                className="input-field"
                placeholder="City, State"
              />
              {errors.location && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.location.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Pet Description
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
                placeholder="Brief description about the pet (max 200 characters)"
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
                    modules={quillModules}
                    formats={quillFormats}
                    placeholder="Provide detailed information about the pet's personality, behavior, medical history, and any special needs..."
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
            onClick={() => navigate('/dashboard/my-pets')}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={isSubmitting || uploading}
            disabled={!imageFile}
          >
            Add Pet
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddPetPage;