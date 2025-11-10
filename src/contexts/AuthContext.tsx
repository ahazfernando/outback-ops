import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type UserRole = 'admin' | 'operations' | 'it' | 'employee';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  permissions?: {
    leadTracking?: 'read' | 'crud';
  };
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const MOCK_USERS: Record<string, User> = {
  'admin@wewill.com.au': {
    id: '1',
    email: 'admin@wewill.com.au',
    name: 'Admin User',
    role: 'admin',
  },
  'ops@wewill.com.au': {
    id: '2',
    email: 'ops@wewill.com.au',
    name: 'Operations Team',
    role: 'operations',
  },
  'it@wewill.com.au': {
    id: '3',
    email: 'it@wewill.com.au',
    name: 'IT Team',
    role: 'it',
  },
  'employee@wewill.com.au': {
    id: '4',
    email: 'employee@wewill.com.au',
    name: 'Employee User',
    role: 'employee',
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('wewill_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user = MOCK_USERS[email.toLowerCase()];
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    setUser(user);
    localStorage.setItem('wewill_user', JSON.stringify(user));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('wewill_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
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
