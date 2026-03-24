# ✅ Checklist de Configuração

## Focus Life + Supabase - Setup Definitivo

Marque conforme vai completando:

---

## 📋 ANTES DE COMEÇAR

- [ ] Node.js instalado (verifique: `node --version`)
- [ ] Git instalado
- [ ] Conta GitHub (para Supabase)
- [ ] Projeto Focus Life baixado/clonado

---

## 🚀 PASSO 1: CRIAR SUPABASE (5 min)

- [ ] Acesse https://supabase.com/
- [ ] Clique "Sign Up"
- [ ] Login com GitHub
- [ ] Clique "New Project"
- [ ] Preencha:
  - [ ] Name: `focus-life`
  - [ ] Password: [qualquer senha forte]
  - [ ] Region: `South America (São Paulo)`
- [ ] Clique "Create new project"
- [ ] Aguarde deployment (⏳ 2 minutos)

---

## 🔑 PASSO 2: COPIAR CREDENCIAIS (2 min)

- [ ] Vá para **Settings** (engrenagem) → **API**
- [ ] Copie:
  - [ ] **Project URL**: guardar em notepad
  - [ ] **anon public key**: guardar em notepad

**Não compartilhe essas chaves!**

---

## 📝 PASSO 3: CONFIGURAR PROJETO (2 min)

- [ ] Abra arquivo `.env.local` no projeto
- [ ] Preencha:
```
VITE_SUPABASE_URL=https://seu-url-do-passo-2
VITE_SUPABASE_ANON_KEY=sua-chave-do-passo-2
```
- [ ] Salve o arquivo
- [ ] Feche e reabra (se estava aberto)

---

## 🗄️ PASSO 4: CRIAR TABELAS (3 min)

### Método A: SQL Completo (Recomendado)

- [ ] No Supabase, vá para "SQL Editor"
- [ ] Clique "New Query"
- [ ] Copie TUDO de [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) seção "3️⃣ Criar Tabelas"
- [ ] Cole tudo no SQL Editor
- [ ] Clique "Run" (botão verde)
- [ ] Aguarde executar

### Método B: SQL Mínimo (Se preferir começar simples)

- [ ] Execute apenas:
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email VARCHAR(255) NOT NULL UNIQUE,
  display_name VARCHAR(255),
  plan VARCHAR(50) DEFAULT 'free',
  plan_expires_at TIMESTAMP,
  total_xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own data"
ON users FOR SELECT
USING (auth.uid() = id);
```

---

## 🔒 PASSO 5: ATIVAR AUTENTICAÇÃO (2 min)

No Supabase:

- [ ] Vá para "Authentication" → "Providers"
- [ ] Verifique se "Email" está ativado
- [ ] Se não, clique para ativar
- [ ] Clique "Save"

---

## 💻 PASSO 6: TESTAR LOCALMENTE (2 min)

Terminal:
```bash
npm run dev
```

Navegador:
- [ ] Acesse http://localhost:5173
- [ ] Clique em "Cadastro"
- [ ] Preencha:
  - [ ] Nome: Seu Nome (qualquer coisa)
  - [ ] Email: seu@email.com
  - [ ] Senha: 123456 (mínimo 6 caracteres)
- [ ] Clique "Criar Conta"
- [ ] Se funcionou, você viu a tela de PLANS! ✅

---

## 📦 PASSO 7: ESCOLHER PLANO (30 seg)

- [ ] Selecione um dos 4 planos (pode ser Gratuito)
- [ ] Clique "Ativar [PLANO]"
- [ ] Aguarde 2 segundos (simulando pagamento)
- [ ] Se funcionou, você viu o DASHBOARD! ✅

---

## 🎉 STATUS: SUCESSO?

Se chegou até aqui:

- [ ] ✅ Supabase criado
- [ ] ✅ Credenciais configuradas
- [ ] ✅ Tabelas criadas
- [ ] ✅ Login funcionando
- [ ] ✅ Planos funcionando
- [ ] ✅ Dashboard acessível

**PARABÉNS! 🎊 Seu app está funcionando!**

---

## 🚀 PRÓXIMAS ETAPAS (Opcional)

### Deploy Web

- [ ] Execute: `npm run build`
- [ ] Upload em Vercel/Netlify (veja [DEPLOYMENT.md](./DEPLOYMENT.md))
- [ ] Adicione variáveis de ambiente no provedor

### Deploy APK

- [ ] Siga [DEPLOYMENT.md](./DEPLOYMENT.md) seção "APK"
- [ ] Build no Android Studio

### Mais Tabelas

- [ ] Quando pronto, execute resto do SQL de [SUPABASE_SETUP.md](./SUPABASE_SETUP.md):
  - [ ] Tasks
  - [ ] Habits
  - [ ] Finances
  - [ ] Notes
  - [ ] Studies

---

## 🆘 PROBLEMA?

### Erro "Invalid API Key"

- [ ] Cheque se está em `.env.local` (não `.env`)
- [ ] Copie a chave pública (anon), não a secreta
- [ ] Reinicie: `npm run dev`

### Erro ao registrar

- [ ] Você executou a tabela de usuários?
- [ ] Você ativou RLS?
- [ ] Você criou a política de segurança?

### Servidor não inicia

```bash
rm -r node_modules
npm install
npm run dev
```

### Ainda com problema?

Leia [QUICK_START.md](./QUICK_START.md) ou [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

---

## 📱 ESTRUTURA DO PROJETO

Arquivos relevantes:
```
focus-life/
├── .env.local              ← VOCÊ PREENCHEU?
├── src/
│   ├── services/
│   │   └── supabaseService.js    ← Lógica de BD
│   ├── contexts/
│   │   └── AuthContext.jsx       ← Login
│   └── pages/
│       ├── Login.jsx
│       ├── Plans.jsx
│       ├── Dashboard.jsx
│       └── ...
├── QUICK_START.md          ← Leia para entender melhor
├── SUPABASE_SETUP.md       ← Setup detalhado
└── package.json            ← npm run dev daqui
```

---

## 📊 RESUMO

| Etapa | Tempo | Status |
|-------|-------|--------|
| Criar Supabase | 5 min | ⏳ Seu turno |
| Copiar Chaves | 2 min | ⏳ Seu turno |
| Config .env | 2 min | ⏳ Seu turno |
| Criar Tabelas | 3 min | ⏳ Seu turno |
| Ativar Auth | 2 min | ⏳ Seu turno |
| **Total Setup** | **14 min** | ⏳ Você consegue! |

---

## ✨ DICAS

1. ✅ **Copie exatamente** as chaves do Supabase
2. ✅ **Use a região São Paulo** (mais rápido)
3. ✅ **Execute o SQL completo** para todas as tabelas
4. ✅ **Reinicie o navegador** após mudanças de .env
5. ✅ **Teste com email real** para receber confirmação

---

## 🎯 PRÓXIMA AÇÃO

👉 **Comece agora! Vá para passo 1:**

Abra: https://supabase.com/

E volte aqui quando chegar no passo 2 → 3 → 4...

---

**Boa sorte! Você consegue! 🚀**
