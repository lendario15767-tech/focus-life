# 🔔 Guia de Configuração Firebase

## Focus Life - Banco de Dados e Autenticação

### ✨ O que foi implementado

- ✅ Autenticação com Email/Senha
- ✅ Banco de dados Firestore
- ✅ Sistema de Planos/Pacotes
- ✅ Gestão de XP e Níveis
- ✅ Armazenamento seguro de dados

### 🚀 Setup do Firebase (Passo a Passo)

#### 1. Criar Projeto no Firebase

1. Acesse: https://console.firebase.google.com/
2. Clique em **"Criar um novo projeto"**
3. Nome do projeto: `Focus Life`
4. Google Analytics: Pode desativar por enquanto

#### 2. Ativar Autenticação

1. Na sidebar, vá para **Authentication**
2. Clique em **"Get Started"**
3. Clique no método **"Email/Senha"**
4. Ative **"Email/Senha"**
5. Clique em **"Salvar"**

#### 3. Criar Firestore Database

1. Na sidebar, vá para **Firestore Database**
2. Clique em **"Criar banco de dados"**
3. Selecione: **"Iniciar no modo teste"** (para desenvolvimento)
4. Selecione localização: **"nam5"** (América do Norte)
5. Clique em **"Criar"**

#### 4. Copiar Configuração

1. Vá para **Project Settings** (engrenagem no canto superior esquerdo)
2. Selecione aba **"Apps"**
3. Clique no botão `</>`
4. Copie o bloco de código que aparece:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc..."
};
```

#### 5. Colar Configuração no Projeto

1. Abra: `src/services/firebaseService.js`
2. Procure por:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDemoKeyForTesting123456789",
  // ...
};
```

3. Substitua com suas credenciais reais do passo 4

### 📊 Configurar Firestore (Regras de Segurança)

Vá para **Firestore Database** → **Regras** e substitua o conteúdo por:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Usuários
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
    
    // Tasks
    match /tasks/{taskId} {
      allow read, write: if request.auth.uid == resource.data.uid;
      allow create: if request.auth.uid == request.resource.data.uid;
    }
    
    // Habits
    match /habits/{habitId} {
      allow read, write: if request.auth.uid == resource.data.uid;
      allow create: if request.auth.uid == request.resource.data.uid;
    }
    
    // Finances
    match /finances/{financeId} {
      allow read, write: if request.auth.uid == resource.data.uid;
      allow create: if request.auth.uid == request.resource.data.uid;
    }
    
    // Notes
    match /notes/{noteId} {
      allow read, write: if request.auth.uid == resource.data.uid;
      allow create: if request.auth.uid == request.resource.data.uid;
    }
  }
}
```

Clique em **"Publicar"**.

### 🔐 Configurar Autenticação (Produção)

Se planeja publicar:

1. Vá para **Authentication** → **Settings**
2. Em **Autorized domains**, adicione seus domínios:
   - `localhost:5173` (desenvolvimento)
   - `seu-domain.com` (produção)

### 💳 Integrar Pagamento (Opcional)

Para aceitar pagamentos reais, você pode integrar:

#### Opção 1: Stripe
```bash
npm install @stripe/react-stripe-js stripe
```

#### Opção 2: Mercado Pago
```bash
npm install @mercadopago/sdk-js
```

#### Opção 3: PayPal
```bash
npm install @paypal/checkout-server-sdk
```

Depois atualize em `src/services/firebaseService.js` a função `processPayment()`.

### 🧪 Testar Autenticação (Demo)

Para fins de teste, você pode:

1. Criar conta fake no Firebase Console
2. Ou usar credenciais de teste:
   - Email: `test@example.com`
   - Senha: `123456`

*Nota: Crie manualmente no Firebase Console se for usar essas credenciais de teste.*

### 📝 Fluxo de Autenticação Implementado

```
┌─────────────────────────────────────────────┐
│                  LOADING                    │
│           Carregando perfil...               │
└──────────┬──────────────────────────────────┘
           │
           ↓
    ┌─────────────────┐
    │ Usuário logado? │
    └──┬──────────┬───┘
       │ NÃO      │ SIM
       ↓          ↓
    ┌─────────────────────────────────────────┐
    │           LOGIN                         │
    │  Email + Senha + Cadastro               │
    └──────────┬──────────────────────────────┘
               │
               ↓
    ┌─────────────────────────────────────────┐
    │           PLANS                         │
    │  Escolher Plano + Comprar               │
    │  (Gratuito, Básico, Pro, Premium)       │
    └──────────┬──────────────────────────────┘
               │
               ↓
    ┌─────────────────────────────────────────┐
    │        DASHBOARD + APP                  │
    │  Acesso total ao app                    │
    └─────────────────────────────────────────┘
```

### 🛡️ Dados Armazenados no Firestore

#### Coleção: `users`
```javascript
{
  uid: "usuario_id",
  email: "user@example.com",
  displayName: "João Silva",
  createdAt: Timestamp,
  plan: "pro", // free, basic, pro, premium
  planExpiresAt: Timestamp,
  planActivatedAt: Timestamp,
  totalXP: 1500,
  level: 2,
  achievements: ["achievement_1", "achievement_2"],
  isActive: true
}
```

#### Coleção: `tasks`
```javascript
{
  uid: "usuario_id",
  title: "Fazer exercício",
  description: "30 minutos de corrida",
  category: "health",
  dueDate: Timestamp,
  priority: "high",
  completed: false,
  createdAt: Timestamp,
  updatedAt: Timestamp,
  tags: ["fitness", "saúde"]
}
```

#### Coleção: `habits`
```javascript
{
  uid: "usuario_id",
  name: "Beber água",
  description: "2 litros por dia",
  frequency: "daily",
  streak: 15,
  color: "#FF6B6B",
  completedDates: [Timestamp, Timestamp],
  createdAt: Timestamp
}
```

### 🔄 Migração de Dados Locais

Se você tinha dados em `localStorage`, pode migrar para Firebase:

```javascript
// src/services/firebaseService.js

export const migrationService = {
  async migrateLocalStorageToFirebase(uid) {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const habits = JSON.parse(localStorage.getItem('habits') || '[]');
    const finances = JSON.parse(localStorage.getItem('finances') || '[]');
    const notes = JSON.parse(localStorage.getItem('notes') || '[]');

    // Adicionar uid a cada documento e fazer upload
    for (const task of tasks) {
      await addDoc(collection(db, 'tasks'), {
        ...task,
        uid: uid
      });
    }
    // Repetir para habits, finances, notes...
  }
};
```

### 📊 Monitorar Uso do Firebase

1. Vá para **Firebase Console**
2. **Usage and Billing** para ver custos
3. **Firestore** → **Database** para ver uso

### 💡 Dicas de Otimização

1. **Indexação**: Firebase sugere índices quando necessário
2. **Paginação**: Use `limit()` e `startAfter()` para grandes conjuntos
3. **Cache**: Configure offline persistence com `enableIndexedDbPersistence()`
4. **Segurança**: Nunca exponha `PRIVATE_KEY` ou credenciais

### 🚨 Troubleshooting

#### ❌ "Cannot read property 'initializeApp' of undefined"
- Solução: Firebase não foi importado corretamente
- Verifique: `import { initializeApp } from 'firebase/app'`

#### ❌ "Missing or insufficient permissions"
- Solução: Verifique as regras do Firestore
- Certifique-se de que o usuário está autenticado

#### ❌ "Query is too complex"
- Solução: Reduza o número de condições na query
- Use índices compostos se necessário

### ✅ Próximos Passos

1. **Integrar Pagamento Real**
   - Escolha: Stripe, Mercado Pago ou PayPal
   - Implemente webhooks para confirmar pagamento

2. **Backup Automático**
   - Configure Cloud Storage para backups
   - Configure Pub/Sub para alertas

3. **Análise**
   - Integre Google Analytics
   - Configure Crashlytics para monitorar erros

4. **CI/CD**
   - Configure GitHub Actions para deploy automático
   - Configure Firebase Hosting para hospedagem

### 📚 Documentação Oficial

- Firebase: https://firebase.google.com/docs
- Firestore: https://firebase.google.com/docs/firestore
- Authentication: https://firebase.google.com/docs/auth

---

**Parabéns! Seu app está pronto com autenticação e banco de dados! 🎉**
