import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Heart, Star, TrendingUp } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { ListingCard } from '../components/ListingCard';
import { calculateDistance, SAN_ISIDRO_COORDS } from '../lib/utils';

export function Home() {
  const { listings } = useApp();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explorar?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const nearbyListings = [...listings]
    .map(l => ({
      ...l,
      distance: calculateDistance(
        SAN_ISIDRO_COORDS.lat,
        SAN_ISIDRO_COORDS.lng,
        l.location.lat,
        l.location.lng
      )
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3);

  const hiddenGems = [...listings]
    .sort((a, b) => b.curatedScore - a.curatedScore)
    .filter(l => !l.tags.includes('popular'))
    .slice(0, 3);

  const trending = [...listings]
    .filter(l => l.reviews.length > 2)
    .sort((a, b) => {
      const avgA = a.reviews.reduce((sum, r) => sum + r.rating, 0) / a.reviews.length;
      const avgB = b.reviews.reduce((sum, r) => sum + r.rating, 0) / b.reviews.length;
      return avgB - avgA;
    })
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-stone-50">
      <div
        className="relative bg-gradient-to-br from-amber-50 via-stone-50 to-amber-50 pt-12 pb-24 border-b border-stone-200"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23d6c5a8\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-5xl sm:text-6xl font-bold text-amber-900 mb-4"
            style={{ fontFamily: '"Brush Script MT", cursive' }}
          >
            Descubre Pérez Zeledón
          </h1>
          <p className="text-xl text-stone-700 mb-8 max-w-2xl mx-auto">
            Experiencias auténticas, joyas escondidas y aventuras inolvidables en la Zona Sur de Costa Rica
          </p>

          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex gap-2 bg-white rounded-full shadow-lg p-2 border border-stone-200">
              <div className="flex-1 flex items-center px-4">
                <Search className="w-5 h-5 text-stone-400 mr-2" />
                <input
                  type="text"
                  placeholder="Buscar experiencias, lugares, actividades..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full outline-none text-stone-700 placeholder-stone-400"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-amber-700 text-white rounded-full hover:bg-amber-800 transition-colors font-medium"
              >
                Buscar
              </button>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {['Cataratas', 'Senderismo', 'Aves', 'Miradores', 'Cultura'].map(tag => (
              <Link
                key={tag}
                to={`/explorar?q=${tag}`}
                className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-sm text-stone-700 hover:bg-white hover:shadow-md transition-all border border-stone-200"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <MapPin className="w-6 h-6 text-amber-700" />
            <h2 className="text-3xl font-bold text-stone-900">Cerca de ti</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyListings.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>

        <section className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <Heart className="w-6 h-6 text-amber-700" />
            <h2 className="text-3xl font-bold text-stone-900">Joyas escondidas</h2>
          </div>
          <p className="text-stone-600 mb-6">
            Lugares especiales curados por locales que conocen cada rincón de Pérez Zeledón
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hiddenGems.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-6 h-6 text-amber-700" />
            <h2 className="text-3xl font-bold text-stone-900">Esta semana en Pérez Zeledón</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trending.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>

        <div className="mt-16 text-center">
          <Link
            to="/explorar"
            className="inline-block px-8 py-3 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition-colors font-medium text-lg"
          >
            Ver todas las experiencias
          </Link>
        </div>
      </div>

      <div className="bg-gradient-to-r from-amber-800 to-amber-900 py-16 border-t border-amber-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">{listings.length}+</div>
              <div className="text-amber-200">Experiencias únicas</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-amber-200">Curado localmente</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">
                <Star className="w-8 h-8 inline fill-amber-300 text-amber-300" /> 4.9
              </div>
              <div className="text-amber-200">Calificación promedio</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
