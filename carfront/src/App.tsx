
import { useState } from 'react';

import {
  Box,
  Divider,
  Typography
} from '@mui/material';

import Settings from './pages/Settings';

import DirectionsCarFilledRoundedIcon from '@mui/icons-material/DirectionsCarFilledRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';

import {
  QueryClient,
  QueryClientProvider
} from '@tanstack/react-query';

import Carlist from './components/Carlist';
import Register from './pages/Register';
import Login from './pages/Login';
import MyCars from './pages/MyCars';

import './App.css';

const queryClient = new QueryClient();

type Page = 'dashboard' | 'mycars' | 'settings' | 'register' | 'login';
function AppContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem('token'))
  );

  const [currentPage, setCurrentPage] = useState<Page>(
    localStorage.getItem('token') ? 'dashboard' : 'login'
  );

  const handleLogin = (token: string) => {
    localStorage.setItem('token', token);
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
    queryClient.clear();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setCurrentPage('login');
    queryClient.clear();
  };

  if (!isAuthenticated) {
    return (
      <Box sx={{ minHeight: '100vh' }}>
        {currentPage === 'register' ? (
          <Register onLoginPage={() => setCurrentPage('login')} />) : (
          <Login
            onLogin={handleLogin}
            onRegister={() => setCurrentPage('register')}
          />
        )}
      </Box>
    );
  }

  return (
    <Box className="app-container">
      {/* Sidebar */}
      <Box className="sidebar">
        <Typography
          variant="h5"
          sx={{
            fontWeight: 900,
            color: '#1976d2',
            mb: 4
          }}
        >
          AutoMarket
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ mb: 1 }}
        >
          MAIN MENU
        </Typography>

        <Box
          className={`sidebar-link ${currentPage === 'dashboard' ? 'active' : ''
            }`}
          onClick={() => setCurrentPage('dashboard')}
          sx={{ cursor: 'pointer' }}
        >
          <DashboardRoundedIcon />
          <span>Dashboard</span>
        </Box>

        <Box
          className={`sidebar-link ${currentPage === 'mycars' ? 'active' : ''
            }`}
          onClick={() => setCurrentPage('mycars')}
          sx={{ cursor: 'pointer' }}
        >
          <DirectionsCarFilledRoundedIcon />
          <span>My Cars</span>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ mb: 1 }}
        >
          ACCOUNT
        </Typography>

        <Box
          className={`sidebar-link ${currentPage === 'settings' ? 'active' : ''}`}
          onClick={() => {
            console.log('Settings clicked');
            setCurrentPage('settings');
          }}
          sx={{ cursor: 'pointer' }}
        >
          <SettingsRoundedIcon />
          <span>Settings</span>
        </Box>

        <Box
          className="sidebar-link"
          onClick={handleLogout}
          sx={{ cursor: 'pointer' }}
        >
          <LogoutRoundedIcon />
          <span>Logout</span>
        </Box>
      </Box>

      {/* Main content */}
      <Box className="main-content">
        <Box
          className="topbar"
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            AutoMarket
          </Typography>

          <Typography color="text.secondary">
            Authorized User
          </Typography>
        </Box>

        <Box sx={{ p: { xs: 2, md: 3 } }}>
          {currentPage === 'dashboard' ? (
            <Carlist />
          ) : currentPage === 'mycars' ? (
            <MyCars />
          ) : currentPage === 'settings' ? (
            <Settings onLogout={handleLogout} />
          ) : null}
        </Box>
      </Box>
    </Box>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
