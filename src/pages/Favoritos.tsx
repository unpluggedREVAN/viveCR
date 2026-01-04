import { Navigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { ListingCard } from '../components/ListingCard';

export function Favoritos() {
  const { user } = useAuth();
  const { listings, favoriteIds } = useApp();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const favoriteListings = listings.filter(l => favoriteIds.includes(l.id));

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <Heart className="w-8 h-8 text-amber-700" />
          <h1 className="text-4xl font-bold text-stone-900">Mis Favoritos</h1>
        </div>

        {favoriteListings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteListings.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 text-stone-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-stone-900 mb-2">
              Aún no tienes favoritos
            </h3>
            <p className="text-stone-600">
              Explora experiencias y guarda tus favoritas para verlas aquí
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
