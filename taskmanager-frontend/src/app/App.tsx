import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { motion } from 'motion/react';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { setUnauthorizedCallback } from '../services/api';

function App() {
  const [user, setUser] = useState<{ id: number; name: string; email: string; token: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored token
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const userName = localStorage.getItem('userName');
    const userEmail = localStorage.getItem('userEmail');

    if (token && userId && userName && userEmail) {
      setUser({
        id: parseInt(userId),
        name: userName,
        email: userEmail,
        token
      });
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Set up callback for handling 401 Unauthorized errors
    setUnauthorizedCallback(() => {
      setUser(null);
    });
  }, []);

  const handleLogin = (userData: { id: number; name: string; email: string; token: string }) => {
    console.log('[App] handleLogin called with userData:', userData);
    console.log('[App] Token to store:', userData.token ? `${userData.token.substring(0, 20)}...` : 'NULL/UNDEFINED');
    setUser(userData);
    localStorage.setItem('token', userData.token);
    localStorage.setItem('userId', userData.id.toString());
    localStorage.setItem('userName', userData.name);
    localStorage.setItem('userEmail', userData.email);
    console.log('[App] Token stored. Verifying:', localStorage.getItem('token') ? 'SUCCESS' : 'FAILED');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-right" theme="dark" richColors />
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <LandingPage onLogin={handleLogin} />
      )}
    </>
  );
}

export default App;