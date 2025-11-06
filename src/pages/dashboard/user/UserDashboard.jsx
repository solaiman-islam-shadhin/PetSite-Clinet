import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { 
  Heart, 
  Plus, 
  FileText, 
  DollarSign, 
  BarChart3, 
  TrendingUp,
  Users,
  Calendar
} from 'lucide-react';

const UserDashboard = () => {
  const { user } = useAuth();

  // Mock dashboard data
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['user-dashboard'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        stats: {
          totalPets: 5,
          adoptedPets: 2,
          pendingRequests: 3,
          totalDonations: 450,
          activeCampaigns: 2,
          receivedDonations: 1200,
        },
        recentActivity: [
          { id: 1, type: 'adoption', message: 'New adoption request for Buddy', time: '2 hours ago' },
          { id: 2, type: 'donation', message: 'Received $50 donation for Max campaign', time: '5 hours ago' },
          { id: 3, type: 'pet', message: 'Added new pet: Luna', time: '1 day ago' },
          { id: 4, type: 'adoption', message: 'Bella was successfully adopted!', time: '2 days ago' },
        ],
        upcomingDeadlines: [
          { id: 1, title: 'Max Medical Fund', deadline: '2024-02-15', type: 'donation' },
          { id: 2, title: 'Luna Adoption Follow-up', deadline: '2024-02-10', type: 'adoption' },
        ]
      };
    },
  });

  const quickActions = [
    {
      name: 'Add New Pet',
      description: 'List a pet for adoption',
      href: '/dashboard/add-pet',
      icon: Plus,
      color: 'bg-blue-500',
    },
    {
      name: 'View My Pets',
      description: 'Manage your listed pets',
      href: '/dashboard/my-pets',
      icon: Heart,
      color: 'bg-pink-500',
    },
    {
      name: 'Adoption Requests',
      description: 'Review adoption applications',
      href: '/dashboard/adoption-requests',
      icon: FileText,
      color: 'bg-green-500',
    },
    {
      name: 'Create Campaign',
      description: 'Start a donation campaign',
      href: '/dashboard/create-donation',
      icon: DollarSign,
      color: 'bg-yellow-500',
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, {user?.displayName}!
        </h1>
        <p className="text-primary-100">
          Here's what's happening with your pets and campaigns today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Pets</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardData?.stats.totalPets}
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
              <Heart className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-green-600 dark:text-green-400 font-medium">
              {dashboardData?.stats.adoptedPets} adopted
            </span>
            <span className="text-gray-600 dark:text-gray-400 ml-2">
              • {dashboardData?.stats.totalPets - dashboardData?.stats.adoptedPets} available
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Requests</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardData?.stats.pendingRequests}
              </p>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-full">
              <FileText className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
          <div className="mt-4">
            <Link 
              to="/dashboard/adoption-requests"
              className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400"
            >
              Review requests →
            </Link>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Raised</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${dashboardData?.stats.receivedDonations}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
              <DollarSign className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400 mr-1" />
            <span className="text-green-600 dark:text-green-400 font-medium">
              {dashboardData?.stats.activeCampaigns} active campaigns
            </span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.name}
              to={action.href}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 ${action.color} rounded-lg group-hover:scale-110 transition-transform`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">
                    {action.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {action.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity & Upcoming Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            {dashboardData?.recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className={`p-2 rounded-full ${
                  activity.type === 'adoption' ? 'bg-blue-100 dark:bg-blue-900' :
                  activity.type === 'donation' ? 'bg-green-100 dark:bg-green-900' :
                  'bg-purple-100 dark:bg-purple-900'
                }`}>
                  {activity.type === 'adoption' ? (
                    <Heart className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  ) : activity.type === 'donation' ? (
                    <DollarSign className="h-4 w-4 text-green-600 dark:text-green-400" />
                  ) : (
                    <Plus className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900 dark:text-white">
                    {activity.message}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Upcoming Deadlines
          </h2>
          <div className="space-y-4">
            {dashboardData?.upcomingDeadlines.map((deadline) => (
              <div key={deadline.id} className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {deadline.title}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Due: {new Date(deadline.deadline).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  deadline.type === 'donation' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                }`}>
                  {deadline.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;