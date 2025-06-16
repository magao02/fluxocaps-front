import { create } from "zustand";

export type User = {
  id: string;
  name: string;
  email: string;
};

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
  setUser: (user: User) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  loading: false,
  error: null,
  setUser: (user) =>
    set({ user, isAuthenticated: true, loading: false, error: null }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error, loading: false }),
  logout: () =>
    set({ user: null, isAuthenticated: false, loading: false, error: null }),
}));
