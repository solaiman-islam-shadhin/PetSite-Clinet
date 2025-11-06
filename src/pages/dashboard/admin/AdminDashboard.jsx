import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Heart, 
  DollarSign, 
  TrendingUp, 
  Calendar,
  Shield,
  BarChart3,
  Activity
} from 'lucide-react';

const AdminDashboard = () => {
  // Mock admin dashboard data
  const { data: adminData, isLoading } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        stats: {
          totalUsers: 1250,
          totalPets: 450,
          adoptedPets: 320,
          totalDonations: 125000,
          activeCampaigns: 45,
          pendingRequests: 23,
        },
        recentActivity: [
          { id: 1, type: 'user', message: 'New user registered: John Doe', time: '5 minutes ago' },
          { id: 2, type: 'pet', message: 'New pet added: Golden Retriever "Max"', time: '15 minutes ago' },
          { id: 3, type: 'adoption', message: 'Pet "Bella" was adopted successfully', time: '1 hour ago' },
          { id: 4, type: 'donation', message: 'New donation campaign created for "Charlie"', time: '2 hours ago' },
          { id: 5, type: 'donation', message: '$500 donated to "Luna" campaign', time: '3 hours ago' },
        ],
        monthlyStats: {
          newUsers: 85,
          newPets: 32,
          adoptions: 28,
          donations: 15600,
        }
      };
    },
  });

  const quickActions = [
    {
      name: 'Manage Users',
      description: 'View and manage all users',
      href: '/dashboard/admin/users',
      icon: Users,
      color: 'bg-blue-500',
      count: adminData?.stats.totalUsers,
    },
    {
      name: 'Manage Pets',
      description: 'Oversee all pet listings',
      href: '/dashboard/admin/pets',
      icon: Heart,
      color: 'bg-pink-500',
      count: adminData?.stats.totalPets,
    },
    {
      name: 'Manage Donations',
      description: 'Monitor donation campaigns',
      href: '/dashboard/admin/donations',
      icon: DollarSign,
      color: 'bg-green-500',
      count: adminData?.stats.activeCampaigns,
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
      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg p-6 text-white">
        <div className="flex items-center space-x-3 mb-2">
          <Shield className="h-8 w-8" />
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        </div>
        <p className="text-purple-100">
          Monitor and manage the entire PawsHome platform from here.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Users</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {adminData?.stats.totalUsers.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
              <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400 mr-1" />
            <span className="text-green-600 dark:text-green-400 font-medium">
              +{adminData?.monthlyStats.newUsers} this month
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Pets</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {adminData?.stats.totalPets}
              </p>
            </div>
            <div className="p-3 bg-pink-100 dark:bg-pink-900 rounded-full">
              <Heart className="h-6 w-6 text-pink-600 dark:text-pink-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-green-600 dark:text-green-400 font-medium">
              {adminData?.stats.adoptedPets} adopted
            </span>
            <span className="text-gray-600 dark:text-gray-400 ml-2">
              • {adminData?.stats.totalPets - adminData?.stats.adoptedPets} available
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Donations</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${adminData?.stats.totalDonations.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
              <DollarSign className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400 mr-1" />
            <span className="text-green-600 dark:text-green-400 font-medium">
              +${adminData?.monthlyStats.donations.toLocaleString()} this month
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Campaigns</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {adminData?.stats.activeCampaigns}
              </p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
              <BarChart3 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-yellow-600 dark:text-yellow-400 font-medium">
              {adminData?.stats.pendingRequests} pending review
            </span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action) => (
            <Link
              key={action.name}
              to={action.href}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 ${action.color} rounded-lg group-hover:scale-110 transition-transform`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {action.count?.toLocaleString()}
                </div>
              </div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                {action.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {action.description}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recent Platform Activity
        </h2>
        <div className="space-y-4">
          {adminData?.recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3">
              <div className={`p-2 rounded-full ${
                activity.type === 'user' ? 'bg-blue-100 dark:bg-blue-900' :
                activity.type === 'pet' ? 'bg-pink-100 dark:bg-pink-900' :
                activity.type === 'adoption' ? 'bg-green-100 dark:bg-green-900' :
                'bg-purple-100 dark:bg-purple-900'
              }`}>
                {activity.type === 'user' ? (
                  <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                ) : activity.type === 'pet' ? (
                  <Heart className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                ) : activity.type === 'adoption' ? (
                  <Activity className="h-4 w-4 text-green-600 dark:text-green-400" />
                ) : (
                  <DollarSign className="h-4 w-4 text-purple-600 dark:text-purple-400" />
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

      {/* Monthly Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">New Users</p>
              <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                +{adminData?.monthlyStats.newUsers}
              </p>
            </div>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">This month</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">New Pets</p>
              <p className="text-xl font-bold text-pink-600 dark:text-pink-400">
                +{adminData?.monthlyStats.newPets}
              </p>
            </div>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">This month</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Adoptions</p>
              <p className="text-xl font-bold text-green-600 dark:text-green-400">
                +{adminData?.monthlyStats.adoptions}
              </p>
            </div>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">This month</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Donations</p>
              <p className="text-xl font-bold text-purple-600 dark:text-purple-400">
                +${adminData?.monthlyStats.donations.toLocaleString()}
              </p>
            </div>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">This month</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;