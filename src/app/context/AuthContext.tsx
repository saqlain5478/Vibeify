import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const savedAuth = localStorage.getItem('stitch_social_auth');
    return savedAuth === 'true';
  });
  const [shouldLogout, setShouldLogout] = useState(false);

  useEffect(() => {
    localStorage.setItem('stitch_social_auth', isAuthenticated.toString());
  }, [isAuthenticated]);

  const login = () => {
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setShouldLogout(true);
  };

  // Effect to handle navigation after logout flag is set
  useEffect(() => {
    if (shouldLogout) {
      setShouldLogout(false);
      window.location.href = '/signin';
    }
  }, [shouldLogout]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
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