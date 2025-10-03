import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'alumni';
  department?: string;
  graduationYear?: number;
  company?: string;
  position?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: Partial<User> & { email: string; password: string }) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('alumni_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Mock login - in production, this would call an API
    if (email === 'admin@ace.edu' && password === 'admin') {
      const adminUser: User = {
        id: 'admin-1',
        email,
        name: 'Admin User',
        role: 'admin',
      };
      setUser(adminUser);
      localStorage.setItem('alumni_user', JSON.stringify(adminUser));
    } else {
      const alumniUser: User = {
        id: 'alumni-1',
        email,
        name: email.split('@')[0],
        role: 'alumni',
        department: 'Computer Science',
        graduationYear: 2020,
        company: 'Tech Corp',
        position: 'Software Engineer',
      };
      setUser(alumniUser);
      localStorage.setItem('alumni_user', JSON.stringify(alumniUser));
    }
  };

  const register = async (data: Partial<User> & { email: string; password: string }) => {
    // Mock registration
    const newUser: User = {
      id: `alumni-${Date.now()}`,
      email: data.email,
      name: data.name || data.email.split('@')[0],
      role: 'alumni',
      department: data.department,
      graduationYear: data.graduationYear,
    };
    setUser(newUser);
    localStorage.setItem('alumni_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('alumni_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
