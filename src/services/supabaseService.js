import { createClient } from '@supabase/supabase-js';

// ============ SUPABASE CONFIG ============
// Supabase é GRÁTIS! 512 MB de dados, sem limites de usuários
// Setup: Veja SUPABASE_SETUP.md

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '';

let supabase;
let isConfigured = false;

// Verificar se está configurado corretamente
if (SUPABASE_URL && SUPABASE_ANON_KEY && 
    !SUPABASE_URL.includes('seu-projeto') && 
    !SUPABASE_ANON_KEY.includes('sua-chave')) {
  try {
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    isConfigured = true;
    console.log('✅ Supabase conectado com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao inicializar Supabase:', error.message);
    isConfigured = false;
  }
} else {
  console.warn('⚠️ Supabase em modo desenvolvimento (sem credenciais reais)');
  isConfigured = false;
}

// ============ MOCK DATA (Desenvolvimento) ============
const mockUsers = {};
let currentAuthUser = null;
const listeners = [];

// ============ AUTH SERVICES ============

export const authService = {
  // Registro de novo usuário
  async register(email, password, displayName) {
    try {
      if (!email || !password) {
        throw new Error('Email e senha são obrigatórios');
      }

      if (password.length < 6) {
        throw new Error('Senha deve ter no mínimo 6 caracteres');
      }

      if (isConfigured && supabase) {
        // Usar Supabase real
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { displayName }
          }
        });

        if (error) throw error;

        const { error: profileError } = await supabase
          .from('users')
          .insert([
            {
              id: data.user.id,
              email: email,
              display_name: displayName,
              plan: 'free',
              plan_expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
              total_xp: 0,
              level: 1,
              is_active: true,
              created_at: new Date()
            }
          ]);

        if (profileError) throw profileError;

        return { success: true, user: data.user };
      } else {
        // Modo desenvolvimento - usar localStorage
        if (mockUsers[email]) {
          throw new Error('Email já cadastrado');
        }

        const userId = 'user_' + Date.now();
        const user = {
          id: userId,
          email,
          user_metadata: { displayName }
        };

        mockUsers[email] = {
          id: userId,
          email,
          password,
          display_name: displayName,
          plan: 'free',
          plan_expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          total_xp: 0,
          level: 1,
          is_active: true,
          created_at: new Date()
        };

        localStorage.setItem('focus_life_users', JSON.stringify(mockUsers));
        currentAuthUser = user;
        localStorage.setItem('focus_life_current_user', JSON.stringify(user));
        
        listeners.forEach(cb => cb(user));

        return { success: true, user };
      }
    } catch (error) {
      console.error('Erro ao registrar:', error);
      return { success: false, error: error.message };
    }
  },

  // Login de usuário
  async login(email, password) {
    try {
      if (!email || !password) {
        throw new Error('Email e senha são obrigatórios');
      }

      if (isConfigured && supabase) {
        // Usar Supabase real
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) throw error;

        return { success: true, user: data.user };
      } else {
        // Modo desenvolvimento - usar localStorage
        const users = JSON.parse(localStorage.getItem('focus_life_users') || '{}');
        const user = users[email];

        if (!user || user.password !== password) {
          throw new Error('Email ou senha inválidos');
        }

        const authUser = {
          id: user.id,
          email: user.email,
          user_metadata: { displayName: user.display_name }
        };

        currentAuthUser = authUser;
        localStorage.setItem('focus_life_current_user', JSON.stringify(authUser));
        
        listeners.forEach(cb => cb(authUser));

        return { success: true, user: authUser };
      }
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      return { success: false, error: error.message };
    }
  },

  // Logout
  async logout() {
    try {
      if (isConfigured && supabase) {
        // Usar Supabase real
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
      } else {
        // Modo desenvolvimento
        currentAuthUser = null;
        localStorage.removeItem('focus_life_current_user');
      }

      listeners.forEach(cb => cb(null));

      return { success: true };
    } catch (error) {
      console.error('Erro ao deslogar:', error);
      return { success: false, error: error.message };
    }
  },

  // Obter usuário atual
  async getCurrentUser() {
    try {
      if (isConfigured && supabase) {
        const { data, error } = await supabase.auth.getUser();
        if (error) throw error;
        return data.user;
      } else {
        return currentAuthUser || null;
      }
    } catch (error) {
      console.error('Erro ao obter usuário:', error);
      return null;
    }
  },

  // Ouvir mudanças de autenticação
  onAuthStateChanged(callback) {
    if (isConfigured && supabase) {
      return supabase.auth.onAuthStateChange((event, session) => {
        callback(session?.user || null);
      });
    } else {
      const savedUser = localStorage.getItem('focus_life_current_user');
      const user = savedUser ? JSON.parse(savedUser) : null;
      currentAuthUser = user;
      
      setTimeout(() => callback(user), 0);
      
      listeners.push(callback);
      
      return () => {
        const index = listeners.indexOf(callback);
        if (index > -1) listeners.splice(index, 1);
      };
    }
  }
};

// ============ USER SERVICES ============

export const userService = {
  // Obter dados do usuário
  async getUser(userId) {
    try {
      if (isConfigured && supabase) {
        // Usar Supabase real
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .eq('id', userId)
          .single();

        if (error) throw error;

        return { success: true, user: data };
      } else {
        // Modo desenvolvimento
        const users = JSON.parse(localStorage.getItem('focus_life_users') || '{}');
        const user = Object.values(users).find(u => u.id === userId);

        if (!user) {
          throw new Error('Usuário não encontrado');
        }

        return { success: true, user };
      }
    } catch (error) {
      console.error('Erro ao obter usuário:', error);
      return { success: false, error: error.message };
    }
  },

  // Atualizar plano do usuário
  async updateUserPlan(userId, planType) {
    try {
      const planDurations = {
        'free': 7,
        'basic': 30,
        'pro': 365,
        'premium': 365
      };

      const expirationDays = planDurations[planType] || 30;
      const expiresAt = new Date(Date.now() + expirationDays * 24 * 60 * 60 * 1000);

      if (isConfigured && supabase) {
        // Usar Supabase real
        const { error } = await supabase
          .from('users')
          .update({
            plan: planType,
            plan_expires_at: expiresAt,
            plan_activated_at: new Date(),
            is_active: true
          })
          .eq('id', userId);

        if (error) throw error;
      } else {
        // Modo desenvolvimento
        const users = JSON.parse(localStorage.getItem('focus_life_users') || '{}');
        const user = Object.values(users).find(u => u.id === userId);

        if (user) {
          user.plan = planType;
          user.plan_expires_at = expiresAt;
          user.plan_activated_at = new Date();
          user.is_active = true;
          localStorage.setItem('focus_life_users', JSON.stringify(users));
        }
      }

      return { success: true };
    } catch (error) {
      console.error('Erro ao atualizar plano:', error);
      return { success: false, error: error.message };
    }
  },

  // Atualizar dados do usuário
  async updateUser(userId, updateData) {
    try {
      if (isConfigured && supabase) {
        // Usar Supabase real
        const { error } = await supabase
          .from('users')
          .update(updateData)
          .eq('id', userId);

        if (error) throw error;
      } else {
        // Modo desenvolvimento
        const users = JSON.parse(localStorage.getItem('focus_life_users') || '{}');
        const user = Object.values(users).find(u => u.id === userId);

        if (user) {
          Object.assign(user, updateData);
          localStorage.setItem('focus_life_users', JSON.stringify(users));
        }
      }

      return { success: true };
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      return { success: false, error: error.message };
    }
  },

  // Adicionar XP ao usuário
  async addXP(userId, xpAmount) {
    try {
      if (isConfigured && supabase) {
        // Usar Supabase real
        const { data: userData, error: fetchError } = await supabase
          .from('users')
          .select('total_xp')
          .eq('id', userId)
          .single();

        if (fetchError) throw fetchError;

        const currentXP = userData.total_xp || 0;
        const newXP = currentXP + xpAmount;
        const newLevel = Math.floor(newXP / 1000) + 1;

        const { error } = await supabase
          .from('users')
          .update({
            total_xp: newXP,
            level: newLevel
          })
          .eq('id', userId);

        if (error) throw error;

        return { success: true, totalXP: newXP, level: newLevel };
      } else {
        // Modo desenvolvimento
        const users = JSON.parse(localStorage.getItem('focus_life_users') || '{}');
        const user = Object.values(users).find(u => u.id === userId);

        if (user) {
          const currentXP = user.total_xp || 0;
          const newXP = currentXP + xpAmount;
          const newLevel = Math.floor(newXP / 1000) + 1;

          user.total_xp = newXP;
          user.level = newLevel;

          localStorage.setItem('focus_life_users', JSON.stringify(users));

          return { success: true, totalXP: newXP, level: newLevel };
        }

        throw new Error('Usuário não encontrado');
      }
    } catch (error) {
      console.error('Erro ao adicionar XP:', error);
      return { success: false, error: error.message };
    }
  }
};

// ============ PAYMENT SERVICES ============

export const paymentService = {
  // Processar pagamento (simulado)
  async processPayment(userId, planType, paymentMethod) {
    try {
      // Simular processamento de pagamento
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Após pagamento bem-sucedido, atualizar plano
      await userService.updateUserPlan(userId, planType);

      return { success: true, orderId: `ORDER_${Date.now()}` };
    } catch (error) {
      console.error('Erro ao processar pagamento:', error);
      return { success: false, error: error.message };
    }
  },

  // Verificar se plano expirou
  async isPlanExpired(userId) {
    try {
      if (isConfigured && supabase) {
        const { data, error } = await supabase
          .from('users')
          .select('plan, plan_expires_at')
          .eq('id', userId)
          .single();

        if (error) throw error;

        const expiresAt = new Date(data.plan_expires_at);
        const now = new Date();

        return {
          success: true,
          isExpired: expiresAt < now,
          expiresAt: expiresAt,
          plan: data.plan
        };
      } else {
        const users = JSON.parse(localStorage.getItem('focus_life_users') || '{}');
        const user = Object.values(users).find(u => u.id === userId);

        if (!user) {
          return { success: true, isExpired: true, plan: 'free', expiresAt: new Date(0) };
        }

        const expiresAt = new Date(user.plan_expires_at || new Date());
        const now = new Date();

        return {
          success: true,
          isExpired: expiresAt < now,
          expiresAt,
          plan: user.plan || 'free'
        };
      }
    } catch (error) {
      console.error('Erro ao verificar plano:', error);
      return { success: false, error: error.message };
    }
  }
};

export default { authService, userService, paymentService };
