import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../lib/types';
import { getUsersSync, getSessionSync, setSession, addUser, updateUser } from '../lib/storage';
import { generateId } from '../lib/utils';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string, displayName: string) => boolean;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const session = getSessionSync();
    if (session) {
      const users = getUsersSync();
      const currentUser = users.find(u => u.id === session.userId);
      if (currentUser) {
        setUser(currentUser);
      }
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    const users = getUsersSync();
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {
      setSession(foundUser.id);
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const register = (email: string, password: string, displayName: string): boolean => {
    const users = getUsersSync();
    const exists = users.find(u => u.email === email);

    if (exists) {
      return false;
    }

    const avatars = [
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200'
    ];

    const newUser: User = {
      id: generateId(),
      email,
      password,
      displayName,
      avatar: avatars[Math.floor(Math.random() * avatars.length)],
      createdAt: new Date().toISOString(),
      preferences: []
    };

    addUser(newUser);
    setSession(newUser.id);
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setSession(null);
    setUser(null);
  };

  const updateProfile = (updates: Partial<User>) => {
    if (!user) return;

    updateUser(user.id, updates);
    setUser({ ...user, ...updates });
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
