'use client'
import { create } from "zustand";
import api from "@/lib/api";

type User = { id: number; email: string; full_name?: string };

type State = {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, fullName: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
  bootstrap: () => Promise<void>;
};

export const useAuth = create<State>((set, get) => ({
  user: null,
  isLoading: false,
  error: null,

  clearError: () => set({ error: null }),

  bootstrap: async () => {
    try {
      set({ isLoading: true });
      const me = await api.me();
      set({ user: me, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.login(email, password);
      if (typeof window !== "undefined") {
        localStorage.setItem("accessToken", data.access_token || data.token);
      }
      const me = await api.me();
      set({ user: me, isLoading: false });
    } catch (e: any) {
      set({ error: e?.response?.data?.detail || "Falha no login", isLoading: false });
      throw e;
    }
  },

  signup: async (email, password, fullName) => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.signup(email, password, fullName);
      if (typeof window !== "undefined") {
        localStorage.setItem("accessToken", data.access_token || data.token);
      }
      const me = await api.me();
      set({ user: me, isLoading: false });
    } catch (e: any) {
      set({ error: e?.response?.data?.detail || "Falha no cadastro", isLoading: false });
      throw e;
    }
  },

  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("accessToken");
      window.location.href = "/login";
    }
    set({ user: null });
  },
}));
