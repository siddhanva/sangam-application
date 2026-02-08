import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, teachers, students } from '@/data/dummyData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'teacher' | 'student') => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, role: 'teacher' | 'student'): boolean => {
    // Demo login - accept any credentials
    if (role === 'teacher') {
      const teacher = teachers[0]; // Default to Sarah Johnson
      setUser(teacher);
      return true;
    } else {
      const student = students[0]; // Default to Alex Martinez
      setUser(student);
      return true;
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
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
