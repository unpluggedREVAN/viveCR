import { Navigate, Link } from 'react-router-dom';
import { Calendar, MapPin, Users, X, Check } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { Button } from '../components/Button';
import { formatDate, formatCurrency } from '../lib/utils';

export function MisViajes() {
  const { user } = useAuth();
  const { getUserBookings, updateBooking, listings } = useApp();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const bookings = getUserBookings(user.id).sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const handleCancel = (bookingId: string) => {
    if (window.confirm('¿Estás seguro de que deseas cancelar esta reserva?')) {
      updateBooking(bookingId, { status: 'Cancelada' });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <Calendar className="w-8 h-8 text-amber-700" />
          <h1 className="text-4xl font-bold text-stone-900">Mis Viajes</h1>
        </div>

        {bookings.length > 0 ? (
          <div className="space-y-6">
            {bookings.map(booking => {
              const listing = listings.find(l => l.id === booking.listingId);
              if (!listing) return null;

              return (
                <div
                  key={booking.id}
                  className={`bg-white rounded-xl shadow-sm border ${booking.status === 'Cancelada'
                    ? 'border-red-200 opacity-75'
                    : 'border-stone-200'
                    } overflow-hidden`}
                >
                  <div className="md:flex">
                    <Link
                      to={`/lugar/${listing.slug}`}
                      className="md:w-64 h-48 md:h-auto"
                    >
                      <img
                        src={listing.heroImage}
                        alt={listing.title}
                        className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                      />
                    </Link>

                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <Link
                            to={`/lugar/${listing.slug}`}
                            className="text-2xl font-bold text-stone-900 hover:text-amber-700 transition-colors"
                          >
                            {listing.title}
                          </Link>
                          <p className="text-stone-600 flex items-center gap-1 mt-1">
                            <MapPin className="w-4 h-4" />
                            {listing.location.district}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${booking.status === 'Confirmada'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                            }`}
                        >
                          {booking.status === 'Confirmada' ? (
                            <span className="flex items-center gap-1">
                              <Check className="w-4 h-4" />
                              Confirmada
                            </span>
                          ) : (
                            <span className="flex items-center gap-1">
                              <X className="w-4 h-4" />
                              Cancelada
                            </span>
                          )}
                        </span>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <div className="text-sm text-stone-600 mb-1">Fecha</div>
                          <div className="font-semibold text-stone-900">
                            {formatDate(booking.checkIn, 'PPP')}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-stone-600 mb-1">Personas</div>
                          <div className="font-semibold text-stone-900 flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {booking.guests}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-stone-600 mb-1">Total</div>
                          <div className="font-bold text-amber-800 text-lg">
                            {formatCurrency(booking.totalCRC)}
                          </div>
                        </div>
                      </div>

                      <div className="bg-stone-50 rounded-lg p-3 mb-4">
                        <div className="text-sm text-stone-600 mb-1">Código de confirmación</div>
                        <code className="font-mono font-semibold text-stone-900">
                          {booking.confirmationCode}
                        </code>
                      </div>

                      {booking.notes && (
                        <div className="mb-4">
                          <div className="text-sm text-stone-600 mb-1">Notas</div>
                          <p className="text-stone-700 text-sm">{booking.notes}</p>
                        </div>
                      )}

                      <div className="flex gap-3">
                        <Link to={`/lugar/${listing.slug}`}>
                          <Button variant="secondary" size="sm">
                            Ver detalles
                          </Button>
                        </Link>
                        {booking.status === 'Confirmada' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCancel(booking.id)}
                            className="text-red-600 hover:bg-red-50"
                          >
                            Cancelar reserva
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <Calendar className="w-16 h-16 text-stone-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-stone-900 mb-2">
              Aún no tienes viajes reservados
            </h3>
            <p className="text-stone-600 mb-6">
              Explora experiencias increíbles en Pérez Zeledón
            </p>
            <Link to="/explorar">
              <Button>Explorar experiencias</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
