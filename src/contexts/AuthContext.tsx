import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'doctor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  specialty?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database
const MOCK_USERS: User[] = [
  { id: '1', name: 'Dr. Amina Otieno', email: 'amina@wellness.ke', role: 'doctor', specialty: 'General Practice' },
  { id: '2', name: 'Dr. Samuel Mwangi', email: 'samuel@wellness.ke', role: 'doctor', specialty: 'Internal Medicine' },
  { id: '3', name: 'Dr. Faith Kilonzo', email: 'faith@wellness.ke', role: 'doctor', specialty: 'Pediatrics' },
  { id: '4', name: 'Admin User', email: 'admin@wellness.ke', role: 'admin' },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simple mock authentication
    const foundUser = MOCK_USERS.find(u => u.email === email);
    
    if (foundUser && password === 'password123') {
      setUser(foundUser);
      localStorage.setItem('wellness_user', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('wellness_user');
  };

  // Check for stored user on mount
  useState(() => {
    const stored = localStorage.getItem('wellness_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) {
        localStorage.removeItem('wellness_user');
      }
    }
  });

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
