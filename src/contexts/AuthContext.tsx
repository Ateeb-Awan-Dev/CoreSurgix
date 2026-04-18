import React, { createContext, useContext, useState, ReactNode } from "react";

const STORAGE_KEY = "coresurgix_user";
const LEGACY_STORAGE_KEY = "surgicore_user";

export type UserRole = "admin" | "doctor";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  department?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isDoctor: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const mockUsers: Record<string, { user: User; password: string }> = {
  "admin@coresurgix.com": {
    password: "admin123",
    user: {
      id: "USR-ADMIN-001",
      name: "Admin CoreSurgix",
      email: "admin@coresurgix.com",
      role: "admin",
      avatar: "AC",
      department: "Administration",
    },
  },
  "surgeon@coresurgix.com": {
    password: "doctor123",
    user: {
      id: "USR-DOC-001",
      name: "Dr. Sarah Chen",
      email: "surgeon@coresurgix.com",
      role: "doctor",
      avatar: "SC",
      department: "Orthopedic Surgery",
    },
  },
};

function readStoredUser(): User | null {
  let raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (raw) {
      localStorage.setItem(STORAGE_KEY, raw);
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    }
  }
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readStoredUser());

  const login = (email: string, password: string) => {
    const entry = mockUsers[email.toLowerCase()];
    if (entry && entry.password === password) {
      setUser(entry.user);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entry.user));
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updated = {
      ...user,
      ...updates,
      avatar: updates.name ? updates.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase() : user.avatar,
    };
    setUser(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const isAdmin = user?.role === "admin";
  const isDoctor = user?.role === "doctor";

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isAdmin, isDoctor, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
