import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Listing, Booking, Thread } from '../lib/types';
import {
  getListingsSync,
  getBookingsSync,
  getFavoritesSync,
  toggleFavorite as toggleFavoriteStorage,
  addBooking as addBookingStorage,
  updateBooking as updateBookingStorage,
  getThreadsSync,
  addThread as addThreadStorage,
  updateThread as updateThreadStorage,
  forceUpdateListings
} from '../lib/storage';

interface AppContextType {
  listings: Listing[];
  getListingBySlug: (slug: string) => Listing | undefined;
  favoriteIds: string[];
  toggleFavorite: (listingId: string) => void;
  isFavorite: (listingId: string) => boolean;
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  updateBooking: (bookingId: string, updates: Partial<Booking>) => void;
  getUserBookings: (userId: string) => Booking[];
  threads: Thread[];
  getThreadByListingAndUser: (listingId: string, userId: string) => Thread | undefined;
  addThread: (thread: Thread) => void;
  updateThread: (threadId: string, updates: Partial<Thread>) => void;
  refreshData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children, userId }: { children: ReactNode; userId: string | null }) {
  const [listings, setListings] = useState<Listing[]>(() => getListingsSync());
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    userId ? getFavoritesSync(userId) : []
  );
  const [bookings, setBookings] = useState<Booking[]>(() => getBookingsSync());
  const [threads, setThreads] = useState<Thread[]>(() => getThreadsSync());

  useEffect(() => {
    forceUpdateListings();
    setListings(getListingsSync());
  }, []);

  const getListingBySlug = (slug: string) => {
    return listings.find(l => l.slug === slug);
  };

  const toggleFavorite = (listingId: string) => {
    if (!userId) return;
    toggleFavoriteStorage(userId, listingId);
    setFavoriteIds(getFavoritesSync(userId));
  };

  const isFavorite = (listingId: string) => {
    return favoriteIds.includes(listingId);
  };

  const addBooking = (booking: Booking) => {
    addBookingStorage(booking);
    setBookings(getBookingsSync());
  };

  const updateBooking = (bookingId: string, updates: Partial<Booking>) => {
    updateBookingStorage(bookingId, updates);
    setBookings(getBookingsSync());
  };

  const getUserBookings = (userId: string) => {
    return bookings.filter(b => b.userId === userId);
  };

  const getThreadByListingAndUser = (listingId: string, userId: string) => {
    return threads.find(t => t.listingId === listingId && t.userId === userId);
  };

  const addThread = (thread: Thread) => {
    addThreadStorage(thread);
    setThreads(getThreadsSync());
  };

  const updateThread = (threadId: string, updates: Partial<Thread>) => {
    updateThreadStorage(threadId, updates);
    setThreads(getThreadsSync());
  };

  const refreshData = () => {
    setBookings(getBookingsSync());
    setThreads(getThreadsSync());
    if (userId) {
      setFavoriteIds(getFavoritesSync(userId));
    }
  };

  return (
    <AppContext.Provider
      value={{
        listings,
        getListingBySlug,
        favoriteIds,
        toggleFavorite,
        isFavorite,
        bookings,
        addBooking,
        updateBooking,
        getUserBookings,
        threads,
        getThreadByListingAndUser,
        addThread,
        updateThread,
        refreshData
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
