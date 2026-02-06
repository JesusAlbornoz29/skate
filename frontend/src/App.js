import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { NoiseOverlay } from './components/NoiseOverlay';
import { Navigation } from './components/Navigation';
import { AuthDialog } from './components/AuthDialog';
import { Landing } from './pages/Landing';
import { Catalog } from './pages/Catalog';
import { TrickDetail } from './pages/TrickDetail';
import { Dashboard } from './pages/Dashboard';
import '@/App.css';

function App() {
  const [user, setUser] = useState(null);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  return (
    <div className="App">
      <NoiseOverlay />
      <BrowserRouter>
        <Navigation user={user} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Landing user={user} onAuthOpen={() => setAuthDialogOpen(true)} />} />
          <Route path="/catalog" element={<Catalog user={user} />} />
          <Route path="/trick/:id" element={<TrickDetail user={user} />} />
          <Route path="/dashboard" element={<Dashboard user={user} />} />
        </Routes>
      </BrowserRouter>
      <AuthDialog 
        isOpen={authDialogOpen} 
        onClose={() => setAuthDialogOpen(false)}
        onSuccess={handleAuthSuccess}
      />
      <Toaster position="top-right" theme="dark" />
    </div>
  );
}

export default App;