import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'noir-auth';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.email) {
          setUser(parsed);
          setIsLoggedIn(true);
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const persist = (userData) => {
    if (userData) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const login = async (email, password) => {
    // Mock authentication — replace with real API call
    if (!email || !password) throw new Error('Email and password are required.');
    const userData = { name: email.split('@')[0], email };
    setUser(userData);
    setIsLoggedIn(true);
    persist(userData);
    return userData;
  };

  const signup = async (name, email, password) => {
    // Mock registration — replace with real API call
    if (!name || !email || !password) throw new Error('All fields are required.');
    const userData = { name, email };
    setUser(userData);
    setIsLoggedIn(true);
    persist(userData);
    return userData;
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    persist(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
