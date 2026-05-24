import { useState, useEffect } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router';
import Home from './pages/Home';
import LoginPage from './components/LoginPage';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { isAuthenticated, isLoading, login, user } = useAuth();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = (email: string, password: string, name: string) => {
    setIsLoggingIn(true);
    // Simulate network delay
    setTimeout(() => {
      const success = login(email, password, name);
      setIsLoggingIn(false);
      if (!success) {
        console.error('Login failed');
      }
    }, 1500);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} isLoading={isLoggingIn} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home user={user} />} />
      </Routes>
    </BrowserRouter>
  );
}