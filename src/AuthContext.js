import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('cineStream_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse stored user", e);
      }
    }
    setLoading(false);
  }, []);

  const hashPassword = async (password) => {
    const msgUint8 = new TextEncoder().encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const login = async (email, password) => {
    const users = JSON.parse(localStorage.getItem('cineStream_users') || '[]');
    const hashedPassword = await hashPassword(password);
    const foundUser = users.find(u => u.email === email && u.password === hashedPassword);
    
    if (foundUser) {
      const { password, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('cineStream_user', JSON.stringify(userWithoutPassword));
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  const register = async (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('cineStream_users') || '[]');
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already exists' };
    }

    const hashedPassword = await hashPassword(password);
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
      subscription: 'free', // default
      watchlist: [],
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('cineStream_users', JSON.stringify(users));
    
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem('cineStream_user', JSON.stringify(userWithoutPassword));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cineStream_user');
    window.location.hash = '#/';
  };

  const updateSubscription = (plan) => {
    if (!user) return;
    const updatedUser = { ...user, subscription: plan };
    setUser(updatedUser);
    localStorage.setItem('cineStream_user', JSON.stringify(updatedUser));
    
    // Update in "database" too
    const users = JSON.parse(localStorage.getItem('cineStream_users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex].subscription = plan;
      localStorage.setItem('cineStream_users', JSON.stringify(users));
    }
  };

  const toggleWatchlist = (item) => {
    if (!user) {
      window.location.hash = '#/login';
      return;
    }
    
    const watchlist = user.watchlist || [];
    const exists = watchlist.find(i => i.id === item.id);
    let newWatchlist;
    
    if (exists) {
      newWatchlist = watchlist.filter(i => i.id !== item.id);
    } else {
      newWatchlist = [...watchlist, item];
    }
    
    const updatedUser = { ...user, watchlist: newWatchlist };
    setUser(updatedUser);
    localStorage.setItem('cineStream_user', JSON.stringify(updatedUser));
    
    // Update in "database" too
    const users = JSON.parse(localStorage.getItem('cineStream_users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex].watchlist = newWatchlist;
      localStorage.setItem('cineStream_users', JSON.stringify(users));
    }
  };

  const isInWatchlist = (id) => {
    return user?.watchlist?.some(i => i.id === id);
  };

  return React.createElement(AuthContext.Provider, { value: { user, login, register, logout, updateSubscription, toggleWatchlist, isInWatchlist, loading } }, children);
}

export function useAuth() {
  return useContext(AuthContext);
}