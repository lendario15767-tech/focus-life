import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs
} from 'firebase/firestore';

// Configuração Firebase (Use as suas credenciais)
const firebaseConfig = {
  apiKey: "AIzaSyDemoKeyForTesting123456789",
  authDomain: "focus-life-app.firebaseapp.com",
  projectId: "focus-life-app",
  storageBucket: "focus-life-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

// NOTA: Atualize firebaseConfig com suas credenciais reais do Firebase Console
// 1. Acesse https://console.firebase.google.com
// 2. Crie um projeto novo
// 3. Ative Authentication (Email/Password)
// 4. Crie Firestore Database
// 5. Copie as credenciais aqui

let app, auth, db;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  console.log('Firebase inicializado com sucesso!');
} catch (error) {
  console.warn('Firebase não configurado. Use credenciais reais em firebaseConfig', error);
}

// ============ AUTH SERVICES ============

export const authService = {
  // Registro de novo usuário
  async register(email, password, displayName) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Atualizar nome do usuário
      await updateProfile(user, { displayName });
      
      // Criar documento do usuário no Firestore
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: displayName,
        createdAt: new Date(),
        plan: 'free',
        planExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 dias grátis
        totalXP: 0,
        level: 1,
        achievements: [],
        isActive: true
      });
      
      return { success: true, user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Login de usuário
  async login(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return { success: true, user: userCredential.user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Logout
  async logout() {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Obter usuário atual
  getCurrentUser() {
    return auth.currentUser;
  },

  // Ouvir mudanças de autenticação
  onAuthStateChanged(callback) {
    return onAuthStateChanged(auth, callback);
  }
};

// ============ USER SERVICES ============

export const userService = {
  // Obter dados do usuário
  async getUser(uid) {
    try {
      const docSnap = await getDoc(doc(db, 'users', uid));
      if (docSnap.exists()) {
        return { success: true, user: docSnap.data() };
      }
      return { success: false, error: 'Usuário não encontrado' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Atualizar plano do usuário
  async updateUserPlan(uid, planType) {
    try {
      const planDurations = {
        'free': 7, // 7 dias
        'basic': 30, // 30 dias
        'pro': 365, // 1 ano
        'premium': 365 // 1 ano
      };

      const expirationDays = planDurations[planType] || 30;
      const expiresAt = new Date(Date.now() + expirationDays * 24 * 60 * 60 * 1000);

      await updateDoc(doc(db, 'users', uid), {
        plan: planType,
        planExpiresAt: expiresAt,
        planActivatedAt: new Date(),
        isActive: true
      });

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Atualizar dados do usuário
  async updateUser(uid, data) {
    try {
      await updateDoc(doc(db, 'users', uid), data);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Adicionar XP ao usuário
  async addXP(uid, xpAmount) {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      const currentXP = userDoc.data().totalXP || 0;
      const newXP = currentXP + xpAmount;
      const newLevel = Math.floor(newXP / 1000) + 1;

      await updateDoc(doc(db, 'users', uid), {
        totalXP: newXP,
        level: newLevel
      });

      return { success: true, totalXP: newXP, level: newLevel };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// ============ PAYMENT SERVICES ============

export const paymentService = {
  // Processar pagamento (integração com Stripe/PayPal)
  async processPayment(uid, planType, paymentMethod) {
    try {
      // Aqui você integraria com Stripe, PayPal etc
      // Por enquanto, vamos simular um pagamento bem-sucedido
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Após pagamento bem-sucedido, atualizar plano
      await userService.updateUserPlan(uid, planType);
      
      return { success: true, orderId: `ORDER_${Date.now()}` };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Verificar se plano expirou
  async isPlanExpired(uid) {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      const userData = userDoc.data();
      const expiresAt = userData.planExpiresAt?.toDate?.() || userData.planExpiresAt;
      const now = new Date();
      
      return {
        success: true,
        isExpired: expiresAt < now,
        expiresAt: expiresAt,
        plan: userData.plan
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

export default { authService, userService, paymentService };
