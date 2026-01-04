export interface Location {
  province: string;
  canton: string;
  district: string;
  lat: number;
  lng: number;
  meetingPointText: string;
}

export interface PriceCRC {
  basePerPerson: number;
  fees: number;
  includes: string[];
}

export interface Host {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
  responseTimeHours: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  date: string;
  rating: number;
  text: string;
}

export interface Availability {
  blockedDates: string[];
}

export type Category = 'cataratas' | 'senderismo' | 'aves' | 'miradores' | 'cultura' | 'reservas-naturales';
export type Difficulty = 'Fácil' | 'Media' | 'Alta';
export type CancellationPolicy = 'Flexible' | 'Moderada' | 'Estricta';

export interface Listing {
  id: string;
  slug: string;
  title: string;
  category: Category;
  tags: string[];
  location: Location;
  heroImage: string;
  gallery: string[];
  summary: string;
  description: string;
  durationHours: number;
  difficulty: Difficulty;
  capacity: number;
  priceCRC: PriceCRC;
  amenities: string[];
  whatToBring: string[];
  rules: string[];
  safety: string[];
  cancellationPolicy: CancellationPolicy;
  host: Host;
  reviews: Review[];
  curatedScore: number;
  availability: Availability;
}

export interface User {
  id: string;
  email: string;
  password: string;
  displayName: string;
  avatar: string;
  createdAt: string;
  preferences: string[];
}

export interface Booking {
  id: string;
  userId: string;
  listingId: string;
  checkIn: string;
  checkOut?: string;
  guests: number;
  notes: string;
  totalCRC: number;
  status: 'Confirmada' | 'Cancelada';
  confirmationCode: string;
  createdAt: string;
}

export interface Message {
  id: string;
  threadId: string;
  senderId: string;
  text: string;
  timestamp: string;
  isSystem: boolean;
}

export interface Thread {
  id: string;
  userId: string;
  hostId: string;
  listingId: string;
  lastMessage: string;
  lastMessageAt: string;
  messages: Message[];
}
