import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar as CalendarIcon, Users, MessageSquare } from 'lucide-react';
import { Listing, Booking } from '../lib/types';
import { formatCurrency, generateId, generateConfirmationCode } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { Button } from './Button';
import { Input } from './Input';
import { Calendar } from './Calendar';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface BookingCardProps {
  listing: Listing;
}

export function BookingCard({ listing }: BookingCardProps) {
  const { user } = useAuth();
  const { addBooking, bookings } = useApp();
  const navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [guests, setGuests] = useState(1);
  const [notes, setNotes] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');

  const blockedDates = [
    ...listing.availability.blockedDates,
    ...bookings
      .filter(b => b.listingId === listing.id && b.status === 'Confirmada')
      .map(b => b.checkIn)
  ];

  const subtotal = listing.priceCRC.basePerPerson * guests;
  const fees = listing.priceCRC.fees * guests;
  const total = subtotal + fees;

  const handleBooking = () => {
    if (!user) {
      navigate('/auth');
      return;
    }

    if (!selectedDate) {
      alert('Por favor selecciona una fecha');
      return;
    }

    if (guests < 1 || guests > listing.capacity) {
      alert(`El número de personas debe estar entre 1 y ${listing.capacity}`);
      return;
    }

    const code = generateConfirmationCode();
    const booking: Booking = {
      id: generateId(),
      userId: user.id,
      listingId: listing.id,
      checkIn: format(selectedDate, 'yyyy-MM-dd'),
      guests,
      notes,
      totalCRC: total,
      status: 'Confirmada',
      confirmationCode: code,
      createdAt: new Date().toISOString()
    };

    addBooking(booking);
    setConfirmationCode(code);
    setShowConfirmation(true);
  };

  if (showConfirmation) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-lg border border-stone-200 sticky top-24">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-stone-900 mb-2">¡Reserva Confirmada!</h3>
          <p className="text-stone-600 mb-4">
            Tu código de confirmación:
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <code className="text-xl font-mono font-bold text-amber-900">
              {confirmationCode}
            </code>
          </div>
          <div className="space-y-2 text-sm text-stone-600 mb-6">
            <p>Fecha: {selectedDate && format(selectedDate, 'PPP', { locale: es })}</p>
            <p>Personas: {guests}</p>
            <p>Total: {formatCurrency(total)}</p>
          </div>
          <Button
            onClick={() => navigate('/mis-viajes')}
            fullWidth
            className="mb-2"
          >
            Ver mis viajes
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate('/')}
            fullWidth
          >
            Volver al inicio
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg border border-stone-200 sticky top-24">
      <div className="mb-6">
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-bold text-stone-900">
            {formatCurrency(listing.priceCRC.basePerPerson)}
          </span>
          <span className="text-stone-600">por persona</span>
        </div>
        <div className="flex items-center gap-1 text-sm text-stone-600">
          <span className="font-semibold">5.0</span>
          <span className="text-yellow-500">★</span>
          <span>· {listing.reviews.length} reseñas</span>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">
            Fecha
          </label>
          <button
            onClick={() => setShowCalendar(!showCalendar)}
            className="w-full px-4 py-3 border border-stone-300 rounded-lg text-left flex items-center justify-between hover:border-amber-600 transition-colors"
          >
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-stone-600" />
              <span className={selectedDate ? 'text-stone-900' : 'text-stone-400'}>
                {selectedDate
                  ? format(selectedDate, 'PPP', { locale: es })
                  : 'Selecciona una fecha'}
              </span>
            </div>
          </button>
          {showCalendar && (
            <div className="mt-2">
              <Calendar
                selectedDate={selectedDate}
                onSelectDate={(date) => {
                  setSelectedDate(date);
                  setShowCalendar(false);
                }}
                blockedDates={blockedDates}
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">
            Personas (máximo {listing.capacity})
          </label>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setGuests(Math.max(1, guests - 1))}
              className="w-10 h-10 rounded-lg border border-stone-300 hover:border-amber-600 transition-colors flex items-center justify-center"
            >
              -
            </button>
            <input
              type="number"
              value={guests}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                if (val >= 1 && val <= listing.capacity) {
                  setGuests(val);
                }
              }}
              min={1}
              max={listing.capacity}
              className="flex-1 text-center px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
            <button
              onClick={() => setGuests(Math.min(listing.capacity, guests + 1))}
              className="w-10 h-10 rounded-lg border border-stone-300 hover:border-amber-600 transition-colors flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">
            Notas para el anfitrión (opcional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Información adicional, preguntas, necesidades especiales..."
            rows={3}
            className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 resize-none"
          />
        </div>
      </div>

      <div className="border-t border-stone-200 pt-4 mb-6">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-stone-600">
              {formatCurrency(listing.priceCRC.basePerPerson)} x {guests} persona{guests > 1 ? 's' : ''}
            </span>
            <span className="text-stone-900 font-medium">{formatCurrency(subtotal)}</span>
          </div>
          {fees > 0 && (
            <div className="flex justify-between">
              <span className="text-stone-600">Tarifas de servicio</span>
              <span className="text-stone-900 font-medium">{formatCurrency(fees)}</span>
            </div>
          )}
          <div className="flex justify-between pt-2 border-t border-stone-200">
            <span className="font-semibold text-stone-900">Total</span>
            <span className="font-bold text-amber-800 text-lg">{formatCurrency(total)}</span>
          </div>
        </div>
      </div>

      <Button onClick={handleBooking} fullWidth size="lg">
        Reservar ahora
      </Button>

      <p className="text-xs text-center text-stone-500 mt-3">
        No se te cobrará en este momento. Demo sin pagos reales.
      </p>
    </div>
  );
}
