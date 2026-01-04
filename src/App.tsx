import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { initializeStorage } from './lib/storage';
import { Home } from './pages/Home';
import { Explorar } from './pages/Explorar';
import { ListingDetail } from './pages/ListingDetail';
import { Mapa } from './pages/Mapa';
import { Favoritos } from './pages/Favoritos';
import { MisViajes } from './pages/MisViajes';
import { Auth } from './pages/Auth';
import { Perfil } from './pages/Perfil';
import { AdminDemo } from './pages/AdminDemo';

function AppContent() {
  const { user } = useAuth();

  return (
    <AppProvider userId={user?.id || null}>
      <div className="min-h-screen bg-stone-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explorar" element={<Explorar />} />
          <Route path="/lugar/:slug" element={<ListingDetail />} />
          <Route path="/mapa" element={<Mapa />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="/mis-viajes" element={<MisViajes />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/admin-demo" element={<AdminDemo />} />
        </Routes>
      </div>
    </AppProvider>
  );
}

function App() {
  useEffect(() => {
    initializeStorage();
  }, []);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
