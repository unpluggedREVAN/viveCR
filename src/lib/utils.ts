import { format, parseISO, addDays, differenceInDays, isAfter, isBefore, isEqual } from 'date-fns';
import { es } from 'date-fns/locale';

export function formatDate(date: string | Date, formatStr: string = 'PPP'): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr, { locale: es });
  } catch {
    return '';
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-CR', {
    style: 'currency',
    currency: 'CRC',
    minimumFractionDigits: 0
  }).format(amount);
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function generateConfirmationCode(): string {
  const year = new Date().getFullYear();
  const random = Math.random().toString(36).substr(2, 6).toUpperCase();
  return `VCR-${year}-${random}`;
}

export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function isDateBlocked(date: Date, blockedDates: string[]): boolean {
  const dateStr = format(date, 'yyyy-MM-dd');
  return blockedDates.includes(dateStr);
}

export function getDaysBetween(start: string, end: string): number {
  return differenceInDays(parseISO(end), parseISO(start)) + 1;
}

export function isDateInPast(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return isBefore(date, today);
}

export function isDateInFuture(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return isAfter(date, today) || isEqual(date, today);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    'cataratas': 'Cataratas',
    'senderismo': 'Senderismo',
    'aves': 'Observación de Aves',
    'miradores': 'Miradores',
    'cultura': 'Cultura & Gastronomía',
    'reservas-naturales': 'Reservas Naturales'
  };
  return labels[category] || category;
}

export function getDifficultyColor(difficulty: string): string {
  const colors: Record<string, string> = {
    'Fácil': 'text-green-600 bg-green-50',
    'Media': 'text-yellow-600 bg-yellow-50',
    'Alta': 'text-red-600 bg-red-50'
  };
  return colors[difficulty] || 'text-gray-600 bg-gray-50';
}

export const SAN_ISIDRO_COORDS = { lat: 9.3703769, lng: -83.7022269 };

export function normalizeCoords(lat: number, lng: number, bounds: { minLat: number; maxLat: number; minLng: number; maxLng: number }) {
  const x = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
  const y = ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * 100;
  return { x, y };
}

export const PEREZ_ZELEDON_BOUNDS = {
  minLat: 9.15,
  maxLat: 9.52,
  minLng: -83.88,
  maxLng: -83.45
};
