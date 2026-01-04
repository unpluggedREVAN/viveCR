import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User, Heart, Compass, Map, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-xl">V</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-2xl font-bold text-amber-800" style={{ fontFamily: '"Brush Script MT", cursive' }}>
                viveCR
              </span>
              <p className="text-xs text-stone-600 -mt-1">Discovering Costa Rica</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/explorar"
              className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors ${isActive('/explorar') ? 'text-amber-700 bg-amber-50' : 'text-stone-700 hover:text-amber-700 hover:bg-stone-50'}`}
            >
              <Compass className="w-4 h-4" />
              Explorar
            </Link>
            <Link
              to="/mapa"
              className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors ${isActive('/mapa') ? 'text-amber-700 bg-amber-50' : 'text-stone-700 hover:text-amber-700 hover:bg-stone-50'}`}
            >
              <Map className="w-4 h-4" />
              Mapa
            </Link>
            {user && (
              <>
                <Link
                  to="/favoritos"
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors ${isActive('/favoritos') ? 'text-amber-700 bg-amber-50' : 'text-stone-700 hover:text-amber-700 hover:bg-stone-50'}`}
                >
                  <Heart className="w-4 h-4" />
                  Favoritos
                </Link>
                <Link
                  to="/mis-viajes"
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors ${isActive('/mis-viajes') ? 'text-amber-700 bg-amber-50' : 'text-stone-700 hover:text-amber-700 hover:bg-stone-50'}`}
                >
                  Mis Viajes
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-full border border-stone-300 hover:shadow-md transition-all"
                >
                  <img src={user.avatar} alt={user.displayName} className="w-7 h-7 rounded-full object-cover" />
                  <span className="hidden sm:inline text-sm font-medium text-stone-700">{user.displayName}</span>
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-stone-200 py-2">
                    <Link
                      to="/perfil"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 text-stone-700"
                    >
                      <Settings className="w-4 h-4" />
                      Mi Perfil
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 hover:bg-stone-50 text-red-600"
                    >
                      <LogOut className="w-4 h-4" />
                      Cerrar Sesión
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/auth"
                className="flex items-center gap-1 px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition-colors"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">Iniciar Sesión</span>
              </Link>
            )}

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-stone-100"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-white">
          <div className="px-4 py-3 space-y-2">
            <Link
              to="/explorar"
              onClick={() => setIsMenuOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg ${isActive('/explorar') ? 'text-amber-700 bg-amber-50' : 'text-stone-700'}`}
            >
              <Compass className="w-4 h-4" />
              Explorar
            </Link>
            <Link
              to="/mapa"
              onClick={() => setIsMenuOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg ${isActive('/mapa') ? 'text-amber-700 bg-amber-50' : 'text-stone-700'}`}
            >
              <Map className="w-4 h-4" />
              Mapa
            </Link>
            {user && (
              <>
                <Link
                  to="/favoritos"
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg ${isActive('/favoritos') ? 'text-amber-700 bg-amber-50' : 'text-stone-700'}`}
                >
                  <Heart className="w-4 h-4" />
                  Favoritos
                </Link>
                <Link
                  to="/mis-viajes"
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg ${isActive('/mis-viajes') ? 'text-amber-700 bg-amber-50' : 'text-stone-700'}`}
                >
                  Mis Viajes
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
