import { create } from 'zustand';
import type { User } from '../types';
import MockDataService from '../services/MockDataService';

interface AuthState {
  isAuthenticated: boolean;
  currentUser: User | null;
  isLoading: boolean;
  errorMessage: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  currentUser: null,
  isLoading: false,
  errorMessage: null,

  login: async (email: string, _password: string) => {
    set({ isLoading: true, errorMessage: null });

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const mockDataService = MockDataService.getInstance();
    const user = mockDataService.getUserByEmail(email);

    if (user) {
      set({
        currentUser: user,
        isAuthenticated: true,
        isLoading: false,
        errorMessage: null,
      });
    } else {
      set({
        errorMessage: 'Invalid email or password',
        isLoading: false,
      });
    }
  },

  signup: async (name: string, email: string, _password: string) => {
    set({ isLoading: true, errorMessage: null });

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const mockDataService = MockDataService.getInstance();
    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      email,
      role: 'User' as any,
      joinedCommunities: [],
      createdAt: new Date(),
      notificationsEnabled: true,
    };

    mockDataService.users.push(newUser);

    set({
      currentUser: newUser,
      isAuthenticated: true,
      isLoading: false,
      errorMessage: null,
    });
  },

  logout: () => {
    set({
      currentUser: null,
      isAuthenticated: false,
      errorMessage: null,
    });
  },
}));

