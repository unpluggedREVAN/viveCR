import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Users,
  Star,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  Shield,
  Package,
  AlertTriangle,
  FileText,
  MessageCircle,
  CheckCircle
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { BookingCard } from '../components/BookingCard';
import { Button } from '../components/Button';
import { formatDate, getCategoryLabel, getDifficultyColor } from '../lib/utils';

export function ListingDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { getListingBySlug, isFavorite, toggleFavorite } = useApp();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const listing = getListingBySlug(slug || '');

  if (!listing) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-stone-900 mb-4">Experiencia no encontrada</h1>
          <Link to="/explorar" className="text-amber-700 hover:text-amber-800 font-medium">
            Ver todas las experiencias
          </Link>
        </div>
      </div>
    );
  }

  const avgRating = listing.reviews.length > 0
    ? (listing.reviews.reduce((sum, r) => sum + r.rating, 0) / listing.reviews.length).toFixed(1)
    : '5.0';

  const handleFavoriteClick = () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    toggleFavorite(listing.id);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % listing.gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + listing.gallery.length) % listing.gallery.length);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/explorar"
          className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 mb-6 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Volver a explorar
        </Link>

        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
            <div>
              <h1 className="text-4xl font-bold text-stone-900 mb-2">{listing.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-stone-600">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  <span className="font-semibold">{avgRating}</span>
                  <span>· {listing.reviews.length} reseñas</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{listing.location.district}, Pérez Zeledón</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={handleFavoriteClick}>
                <Heart
                  className={`w-5 h-5 ${isFavorite(listing.id) ? 'fill-red-500 text-red-500' : ''}`}
                />
              </Button>
              <Button variant="ghost">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">
              {getCategoryLabel(listing.category)}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(listing.difficulty)}`}>
              {listing.difficulty}
            </span>
            {listing.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="relative rounded-xl overflow-hidden mb-6 group">
              <img
                src={listing.gallery[currentImageIndex]}
                alt={listing.title}
                className="w-full aspect-[16/10] object-cover"
              />
              {listing.gallery.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {listing.gallery.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImageIndex(i)}
                        className={`w-2 h-2 rounded-full transition-all ${i === currentImageIndex ? 'bg-white w-6' : 'bg-white/50'
                          }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <Clock className="w-5 h-5 text-amber-700 mb-2" />
                <div className="text-sm text-stone-600">Duración</div>
                <div className="font-semibold text-stone-900">{listing.durationHours}h</div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <Users className="w-5 h-5 text-amber-700 mb-2" />
                <div className="text-sm text-stone-600">Capacidad</div>
                <div className="font-semibold text-stone-900">Hasta {listing.capacity}</div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <Shield className="w-5 h-5 text-amber-700 mb-2" />
                <div className="text-sm text-stone-600">Cancelación</div>
                <div className="font-semibold text-stone-900">{listing.cancellationPolicy}</div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <Star className="w-5 h-5 text-amber-700 mb-2" />
                <div className="text-sm text-stone-600">Calificación</div>
                <div className="font-semibold text-stone-900">{avgRating}/5.0</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 mb-6 border border-stone-200">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">Descripción</h2>
              <p className="text-stone-700 leading-relaxed whitespace-pre-line">{listing.description}</p>
            </div>

            <div className="bg-white rounded-xl p-6 mb-6 border border-stone-200">
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-amber-700" />
                <h2 className="text-2xl font-bold text-stone-900">Qué incluye</h2>
              </div>
              <ul className="grid md:grid-cols-2 gap-3">
                {listing.priceCRC.includes.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-stone-700">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 mb-6 border border-stone-200">
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-amber-700" />
                <h2 className="text-2xl font-bold text-stone-900">Qué llevar</h2>
              </div>
              <ul className="grid md:grid-cols-2 gap-3">
                {listing.whatToBring.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-stone-700">
                    <span className="w-1.5 h-1.5 bg-amber-700 rounded-full mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 mb-6 border border-stone-200">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-amber-700" />
                <h2 className="text-2xl font-bold text-stone-900">Reglas y políticas</h2>
              </div>
              <ul className="space-y-2">
                {listing.rules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-2 text-stone-700">
                    <span className="w-1.5 h-1.5 bg-stone-400 rounded-full mt-2 flex-shrink-0" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-4 border-t border-stone-200">
                <p className="text-sm text-stone-600">
                  <strong>Política de cancelación:</strong>{' '}
                  {listing.cancellationPolicy === 'Flexible' && 'Cancelación gratuita hasta 24h antes.'}
                  {listing.cancellationPolicy === 'Moderada' && 'Cancelación gratuita hasta 5 días antes.'}
                  {listing.cancellationPolicy === 'Estricta' && 'Cancelación con penalización.'}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 mb-6 border border-stone-200">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-amber-700" />
                <h2 className="text-2xl font-bold text-stone-900">Información de seguridad</h2>
              </div>
              <ul className="space-y-2">
                {listing.safety.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-stone-700">
                    <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {listing.amenities.length > 0 && (
              <div className="bg-white rounded-xl p-6 mb-6 border border-stone-200">
                <h2 className="text-2xl font-bold text-stone-900 mb-4">Amenidades</h2>
                <div className="flex flex-wrap gap-2">
                  {listing.amenities.map((amenity, i) => (
                    <span key={i} className="px-3 py-1.5 bg-stone-100 text-stone-700 rounded-lg text-sm">
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-xl p-6 mb-6 border border-stone-200">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">Tu anfitrión</h2>
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={listing.host.avatar}
                  alt={listing.host.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-stone-900">{listing.host.name}</h3>
                    {listing.host.verified && (
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">
                        Verificado
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-stone-600">
                    Responde en ~{listing.host.responseTimeHours}h
                  </p>
                </div>
              </div>
              <Button variant="secondary" fullWidth>
                <MessageCircle className="w-4 h-4 mr-2" />
                Contactar anfitrión
              </Button>
            </div>

            <div className="bg-white rounded-xl p-6 border border-stone-200">
              <h2 className="text-2xl font-bold text-stone-900 mb-6">
                Reseñas ({listing.reviews.length})
              </h2>
              <div className="space-y-6">
                {listing.reviews.map(review => (
                  <div key={review.id} className="border-b border-stone-200 last:border-0 pb-6 last:pb-0">
                    <div className="flex items-start gap-3 mb-3">
                      <img
                        src={review.userAvatar}
                        alt={review.userName}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-stone-900">{review.userName}</h4>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: review.rating }).map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-stone-500">
                          {formatDate(review.date, 'PPP')}
                        </p>
                      </div>
                    </div>
                    <p className="text-stone-700">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <BookingCard listing={listing} />
          </div>
        </div>
      </div>
    </div>
  );
}
