import React, { createContext, useState, useEffect, useCallback } from 'react';
import { authService, userService, paymentService } from '../services/supabaseService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [planExpired, setPlanExpired] = useState(false);
  const [error, setError] = useState(null);

  // Monitorar mudanças de autenticação
  useEffect(() => {
    const unsubscribe = authService.onAuthStateChanged(async (authUser) => {
      if (authUser) {
        setUser(authUser);
        
        // Carregar dados do usuário
        const userResult = await userService.getUser(authUser.uid);
        if (userResult.success) {
          setUserData(userResult.user);
          
          // Verificar se plano expirou
          const planResult = await paymentService.isPlanExpired(authUser.uid);
          if (planResult.success) {
            setPlanExpired(planResult.isExpired);
          }
        }
      } else {
        setUser(null);
        setUserData(null);
        setPlanExpired(false);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Login
  const login = useCallback(async (email, password) => {
    setError(null);
    const result = await authService.login(email, password);
    if (!result.success) {
      setError(result.error);
      return { success: false, error: result.error };
    }
    return { success: true };
  }, []);

  // Registro
  const register = useCallback(async (email, password, displayName) => {
    setError(null);
    const result = await authService.register(email, password, displayName);
    if (!result.success) {
      setError(result.error);
      return { success: false, error: result.error };
    }
    return { success: true };
  }, []);

  // Logout
  const logout = useCallback(async () => {
    setError(null);
    await authService.logout();
    setUser(null);
    setUserData(null);
  }, []);

  // Comprar plano
  const buyPlan = useCallback(async (planType) => {
    setError(null);
    if (!user) {
      setError('Usuário não autenticado');
      return { success: false };
    }

    const result = await paymentService.processPayment(user.uid, planType, 'card');
    if (!result.success) {
      setError(result.error);
      return { success: false, error: result.error };
    }

    // Atualizar dados do usuário
    const updatedUser = await userService.getUser(user.uid);
    if (updatedUser.success) {
      setUserData(updatedUser.user);
      setPlanExpired(false);
    }

    return { success: true };
  }, [user]);

  // Valor do contexto
  const value = {
    user,
    userData,
    loading,
    planExpired,
    error,
    login,
    register,
    logout,
    buyPlan,
    setError
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Hook customizado para usar AuthContext
export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
};
