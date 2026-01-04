import { Link } from 'react-router-dom';
import { Heart, MapPin, Clock } from 'lucide-react';
import { Listing } from '../lib/types';
import { formatCurrency, getCategoryLabel, getDifficultyColor } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useApp();

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      alert('Debes iniciar sesión para guardar favoritos');
      return;
    }
    toggleFavorite(listing.id);
  };

  const avgRating = listing.reviews.length > 0
    ? (listing.reviews.reduce((sum, r) => sum + r.rating, 0) / listing.reviews.length).toFixed(1)
    : '5.0';

  return (
    <Link
      to={`/lugar/${listing.slug}`}
      className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-stone-200"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={listing.heroImage}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:scale-110 transition-transform"
        >
          <Heart
            className={`w-4 h-4 ${isFavorite(listing.id) ? 'fill-red-500 text-red-500' : 'text-stone-600'}`}
          />
        </button>
        <div className="absolute bottom-3 left-3">
          <span className={`px-2 py-1 rounded-md text-xs font-medium ${getDifficultyColor(listing.difficulty)}`}>
            {listing.difficulty}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-stone-900 text-lg group-hover:text-amber-700 transition-colors line-clamp-1">
              {listing.title}
            </h3>
            <p className="text-sm text-stone-600 flex items-center gap-1 mt-1">
              <MapPin className="w-3 h-3" />
              {listing.location.district}
            </p>
          </div>
          <div className="flex items-center gap-1 ml-2">
            <span className="text-sm font-semibold text-stone-900">{avgRating}</span>
            <span className="text-yellow-500">★</span>
          </div>
        </div>

        <p className="text-sm text-stone-600 mb-3 line-clamp-2">
          {listing.summary}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-stone-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {listing.durationHours}h
            </span>
            <span className="px-2 py-0.5 bg-stone-100 rounded-full">
              {getCategoryLabel(listing.category)}
            </span>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-amber-800">
              {formatCurrency(listing.priceCRC.basePerPerson)}
            </div>
            <div className="text-xs text-stone-500">por persona</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
