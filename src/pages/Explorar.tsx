import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { ListingCard } from '../components/ListingCard';
import { Button } from '../components/Button';
import { Category, Difficulty } from '../lib/types';
import { calculateDistance, SAN_ISIDRO_COORDS, getCategoryLabel } from '../lib/utils';

export function Explorar() {
  const { listings } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [maxPrice, setMaxPrice] = useState(100000);
  const [maxDuration, setMaxDuration] = useState(48);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [familyFriendly, setFamilyFriendly] = useState(false);
  const [guideIncluded, setGuideIncluded] = useState(false);
  const [sortBy, setSortBy] = useState<'recommended' | 'distance' | 'price-asc' | 'price-desc' | 'duration'>('recommended');

  const categories: { value: Category | 'all'; label: string }[] = [
    { value: 'all', label: 'Todas' },
    { value: 'cataratas', label: 'Cataratas' },
    { value: 'senderismo', label: 'Senderismo' },
    { value: 'aves', label: 'Observación de Aves' },
    { value: 'miradores', label: 'Miradores' },
    { value: 'cultura', label: 'Cultura & Gastronomía' },
    { value: 'reservas-naturales', label: 'Reservas Naturales' }
  ];

  const filteredAndSortedListings = useMemo(() => {
    let results = [...listings];

    const query = searchParams.get('q') || searchQuery;
    if (query) {
      const lowerQuery = query.toLowerCase();
      results = results.filter(l =>
        l.title.toLowerCase().includes(lowerQuery) ||
        l.description.toLowerCase().includes(lowerQuery) ||
        l.tags.some(t => t.toLowerCase().includes(lowerQuery)) ||
        l.location.district.toLowerCase().includes(lowerQuery)
      );
    }

    if (selectedCategory !== 'all') {
      results = results.filter(l => l.category === selectedCategory);
    }

    results = results.filter(l => l.priceCRC.basePerPerson <= maxPrice);
    results = results.filter(l => l.durationHours <= maxDuration);

    if (selectedDifficulty !== 'all') {
      results = results.filter(l => l.difficulty === selectedDifficulty);
    }

    if (familyFriendly) {
      results = results.filter(l => l.tags.includes('familiar'));
    }

    if (guideIncluded) {
      results = results.filter(l => l.amenities.includes('Guía incluido'));
    }

    results = results.map(l => ({
      ...l,
      distance: calculateDistance(
        SAN_ISIDRO_COORDS.lat,
        SAN_ISIDRO_COORDS.lng,
        l.location.lat,
        l.location.lng
      )
    }));

    switch (sortBy) {
      case 'distance':
        results.sort((a, b) => a.distance - b.distance);
        break;
      case 'price-asc':
        results.sort((a, b) => a.priceCRC.basePerPerson - b.priceCRC.basePerPerson);
        break;
      case 'price-desc':
        results.sort((a, b) => b.priceCRC.basePerPerson - a.priceCRC.basePerPerson);
        break;
      case 'duration':
        results.sort((a, b) => a.durationHours - b.durationHours);
        break;
      case 'recommended':
      default:
        results.sort((a, b) => b.curatedScore - a.curatedScore);
        break;
    }

    return results;
  }, [listings, searchParams, searchQuery, selectedCategory, maxPrice, maxDuration, selectedDifficulty, familyFriendly, guideIncluded, sortBy]);

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="bg-white border-b border-stone-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="secondary"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtros
            </Button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
            >
              <option value="recommended">Recomendados</option>
              <option value="distance">Más cerca</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
              <option value="duration">Duración</option>
            </select>

            <div className="ml-auto text-sm text-stone-600">
              {filteredAndSortedListings.length} experiencias
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {showFilters && (
            <aside className="hidden md:block w-64 flex-shrink-0">
              <div className="sticky top-32 bg-white rounded-xl p-6 shadow-sm border border-stone-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-stone-900">Filtros</h3>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setMaxPrice(100000);
                      setMaxDuration(48);
                      setSelectedDifficulty('all');
                      setFamilyFriendly(false);
                      setGuideIncluded(false);
                    }}
                    className="text-sm text-amber-700 hover:text-amber-800"
                  >
                    Limpiar
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Categoría
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value as any)}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                    >
                      {categories.map(cat => (
                        <option key={cat.value} value={cat.value}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Precio máximo: ₡{maxPrice.toLocaleString()}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      step="5000"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Duración máxima: {maxDuration}h
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="48"
                      step="1"
                      value={maxDuration}
                      onChange={(e) => setMaxDuration(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Dificultad
                    </label>
                    <select
                      value={selectedDifficulty}
                      onChange={(e) => setSelectedDifficulty(e.target.value as any)}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                    >
                      <option value="all">Todas</option>
                      <option value="Fácil">Fácil</option>
                      <option value="Media">Media</option>
                      <option value="Alta">Alta</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={familyFriendly}
                        onChange={(e) => setFamilyFriendly(e.target.checked)}
                        className="w-4 h-4 text-amber-700 rounded focus:ring-amber-600"
                      />
                      <span className="text-sm text-stone-700">Ideal para familias</span>
                    </label>

                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={guideIncluded}
                        onChange={(e) => setGuideIncluded(e.target.checked)}
                        className="w-4 h-4 text-amber-700 rounded focus:ring-amber-600"
                      />
                      <span className="text-sm text-stone-700">Guía incluido</span>
                    </label>
                  </div>
                </div>
              </div>
            </aside>
          )}

          <div className="flex-1">
            {filteredAndSortedListings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSortedListings.map(listing => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Filter className="w-16 h-16 text-stone-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-stone-900 mb-2">
                  No se encontraron resultados
                </h3>
                <p className="text-stone-600 mb-6">
                  Intenta ajustar los filtros o realizar otra búsqueda
                </p>
                <Button
                  onClick={() => {
                    setSelectedCategory('all');
                    setMaxPrice(100000);
                    setMaxDuration(48);
                    setSelectedDifficulty('all');
                    setFamilyFriendly(false);
                    setGuideIncluded(false);
                    setSearchQuery('');
                    setSearchParams({});
                  }}
                >
                  Limpiar filtros
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
