import React, { createContext, useContext, useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [adminUser, setAdminUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize state based on current auth store
    const initModel = pb.authStore.model;
    if (initModel) {
      if (initModel.collectionName === 'admin_users') {
        setAdminUser(initModel);
      } else {
        setCurrentUser(initModel);
      }
    }

    const unsubscribe = pb.authStore.onChange((token, model) => {
      if (!model) {
        setCurrentUser(null);
        setAdminUser(null);
      } else if (model.collectionName === 'admin_users') {
        setAdminUser(model);
        setCurrentUser(null); // PocketBase singleton auth implies one active user at a time
      } else {
        setCurrentUser(model);
        setAdminUser(null);
      }
    });
    
    setIsLoading(false);
    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    const authData = await pb.collection('users').authWithPassword(email, password, { $autoCancel: false });
    return authData;
  };

  const adminLogin = async (email, password) => {
    const authData = await pb.collection('admin_users').authWithPassword(email, password, { $autoCancel: false });
    return authData;
  };

  const signup = async (data) => {
    const record = await pb.collection('users').create({
      ...data,
      passwordConfirm: data.password
    }, { $autoCancel: false });
    await login(data.email, data.password);
    return record;
  };

  const logout = () => {
    if (pb.authStore.model?.collectionName === 'users') {
      pb.authStore.clear();
    }
  };

  const adminLogout = () => {
    if (pb.authStore.model?.collectionName === 'admin_users') {
      pb.authStore.clear();
    }
  };

  const value = {
    currentUser,
    adminUser,
    login,
    adminLogin,
    signup,
    logout,
    adminLogout,
    isAdmin: !!adminUser,
    isAdminAuthenticated: !!adminUser,
    isAuthenticated: !!currentUser
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
}