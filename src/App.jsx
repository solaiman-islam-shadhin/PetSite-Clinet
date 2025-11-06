import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/home/HomePage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import PetListingPage from './pages/pets/PetListingPage';
import PetDetailsPage from './pages/pets/PetDetailsPage';
import DonationCampaignsPage from './pages/donations/DonationCampaignsPage';
import DonationDetailsPage from './pages/donations/DonationDetailsPage';
import DashboardLayout from './pages/dashboard/DashboardLayout';
import UserDashboard from './pages/dashboard/user/UserDashboard';
import AddPetPage from './pages/dashboard/user/AddPetPage';
import MyPetsPage from './pages/dashboard/user/MyPetsPage';
import AdoptionRequestsPage from './pages/dashboard/user/AdoptionRequestsPage';
import CreateDonationPage from './pages/dashboard/user/CreateDonationPage';
import MyDonationCampaignsPage from './pages/dashboard/user/MyDonationCampaignsPage';
import MyDonationsPage from './pages/dashboard/user/MyDonationsPage';
import AdminDashboard from './pages/dashboard/admin/AdminDashboard';
import AllUsersPage from './pages/dashboard/admin/AllUsersPage';
import AllPetsPage from './pages/dashboard/admin/AllPetsPage';
import AllDonationsPage from './pages/dashboard/admin/AllDonationsPage';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <Router>
            <div className="App">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Layout />}>
                  <Route index element={<HomePage />} />
                  <Route path="pets" element={<PetListingPage />} />
                  <Route path="pets/:id" element={<PetDetailsPage />} />
                  <Route path="donations" element={<DonationCampaignsPage />} />
                  <Route path="donations/:id" element={<DonationDetailsPage />} />
                </Route>

                {/* Auth Routes */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* Dashboard Routes */}
                <Route path="/dashboard" element={<DashboardLayout />}>
                  {/* User Dashboard Routes */}
                  <Route index element={<UserDashboard />} />
                  <Route path="add-pet" element={<AddPetPage />} />
                  <Route path="my-pets" element={<MyPetsPage />} />
                  <Route path="adoption-requests" element={<AdoptionRequestsPage />} />
                  <Route path="create-donation" element={<CreateDonationPage />} />
                  <Route path="my-donation-campaigns" element={<MyDonationCampaignsPage />} />
                  <Route path="my-donations" element={<MyDonationsPage />} />

                  {/* Admin Dashboard Routes */}
                  <Route path="admin" element={<AdminDashboard />} />
                  <Route path="admin/users" element={<AllUsersPage />} />
                  <Route path="admin/pets" element={<AllPetsPage />} />
                  <Route path="admin/donations" element={<AllDonationsPage />} />
                </Route>
              </Routes>

              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: 'var(--toast-bg)',
                    color: 'var(--toast-color)',
                  },
                }}
              />
            </div>
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;