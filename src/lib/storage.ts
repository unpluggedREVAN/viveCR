import { SEED_LISTINGS, SEED_USER } from './seedData';
import { Listing, User, Booking, Thread } from './types';

const KEYS = {
  SEEDED: 'vivecr_seeded',
  USERS: 'vivecr_users',
  SESSION: 'vivecr_session',
  LISTINGS: 'vivecr_listings',
  BOOKINGS: 'vivecr_bookings',
  FAVORITES: 'vivecr_favorites',
  THREADS: 'vivecr_threads'
};

export function initializeStorage(): void {
  try {
    const seeded = localStorage.getItem(KEYS.SEEDED);
    if (!seeded) {
      localStorage.setItem(KEYS.LISTINGS, JSON.stringify(SEED_LISTINGS));
      localStorage.setItem(KEYS.USERS, JSON.stringify([SEED_USER]));
      localStorage.setItem(KEYS.BOOKINGS, JSON.stringify([]));
      localStorage.setItem(KEYS.FAVORITES, JSON.stringify({}));
      localStorage.setItem(KEYS.THREADS, JSON.stringify([]));
      localStorage.setItem(KEYS.SEEDED, 'true');
    }
  } catch (error) {
    console.error('Error initializing storage:', error);
  }
}

export function getListingsSync(): Listing[] {
  try {
    const data = localStorage.getItem(KEYS.LISTINGS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading listings:', error);
  }
  return SEED_LISTINGS;
}

export function getUsersSync(): User[] {
  try {
    const data = localStorage.getItem(KEYS.USERS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading users:', error);
  }
  return [SEED_USER];
}

export function getSessionSync(): { userId: string } | null {
  try {
    const data = localStorage.getItem(KEYS.SESSION);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading session:', error);
  }
  return null;
}

export function setSession(userId: string | null): void {
  try {
    if (userId) {
      localStorage.setItem(KEYS.SESSION, JSON.stringify({ userId }));
    } else {
      localStorage.removeItem(KEYS.SESSION);
    }
  } catch (error) {
    console.error('Error setting session:', error);
  }
}

export function addUser(user: User): void {
  try {
    const users = getUsersSync();
    users.push(user);
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  } catch (error) {
    console.error('Error adding user:', error);
  }
}

export function updateUser(userId: string, updates: Partial<User>): void {
  try {
    const users = getUsersSync();
    const index = users.findIndex(u => u.id === userId);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    }
  } catch (error) {
    console.error('Error updating user:', error);
  }
}

export function getBookingsSync(): Booking[] {
  try {
    const data = localStorage.getItem(KEYS.BOOKINGS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading bookings:', error);
  }
  return [];
}

export function addBooking(booking: Booking): void {
  try {
    const bookings = getBookingsSync();
    bookings.push(booking);
    localStorage.setItem(KEYS.BOOKINGS, JSON.stringify(bookings));
  } catch (error) {
    console.error('Error adding booking:', error);
  }
}

export function updateBooking(bookingId: string, updates: Partial<Booking>): void {
  try {
    const bookings = getBookingsSync();
    const index = bookings.findIndex(b => b.id === bookingId);
    if (index !== -1) {
      bookings[index] = { ...bookings[index], ...updates };
      localStorage.setItem(KEYS.BOOKINGS, JSON.stringify(bookings));
    }
  } catch (error) {
    console.error('Error updating booking:', error);
  }
}

export function getFavoritesSync(userId: string): string[] {
  try {
    const data = localStorage.getItem(KEYS.FAVORITES);
    if (data) {
      const favorites = JSON.parse(data);
      return favorites[userId] || [];
    }
  } catch (error) {
    console.error('Error reading favorites:', error);
  }
  return [];
}

export function toggleFavorite(userId: string, listingId: string): void {
  try {
    const data = localStorage.getItem(KEYS.FAVORITES);
    const favorites = data ? JSON.parse(data) : {};
    const userFavs = favorites[userId] || [];

    const index = userFavs.indexOf(listingId);
    if (index > -1) {
      userFavs.splice(index, 1);
    } else {
      userFavs.push(listingId);
    }

    favorites[userId] = userFavs;
    localStorage.setItem(KEYS.FAVORITES, JSON.stringify(favorites));
  } catch (error) {
    console.error('Error toggling favorite:', error);
  }
}

export function getThreadsSync(): Thread[] {
  try {
    const data = localStorage.getItem(KEYS.THREADS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading threads:', error);
  }
  return [];
}

export function addThread(thread: Thread): void {
  try {
    const threads = getThreadsSync();
    threads.push(thread);
    localStorage.setItem(KEYS.THREADS, JSON.stringify(threads));
  } catch (error) {
    console.error('Error adding thread:', error);
  }
}

export function updateThread(threadId: string, updates: Partial<Thread>): void {
  try {
    const threads = getThreadsSync();
    const index = threads.findIndex(t => t.id === threadId);
    if (index !== -1) {
      threads[index] = { ...threads[index], ...updates };
      localStorage.setItem(KEYS.THREADS, JSON.stringify(threads));
    }
  } catch (error) {
    console.error('Error updating thread:', error);
  }
}

export function forceUpdateListings(): void {
  try {
    localStorage.setItem(KEYS.LISTINGS, JSON.stringify(SEED_LISTINGS));
  } catch (error) {
    console.error('Error forcing listings update:', error);
  }
}

export function resetStorage(): void {
  try {
    localStorage.removeItem(KEYS.SEEDED);
    localStorage.removeItem(KEYS.USERS);
    localStorage.removeItem(KEYS.SESSION);
    localStorage.removeItem(KEYS.LISTINGS);
    localStorage.removeItem(KEYS.BOOKINGS);
    localStorage.removeItem(KEYS.FAVORITES);
    localStorage.removeItem(KEYS.THREADS);
    initializeStorage();
  } catch (error) {
    console.error('Error resetting storage:', error);
  }
}
