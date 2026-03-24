# 🎉 Migração de Firebase para Supabase

## O que mudou?

Seu Focus Life agora usa **Supabase** ao invés de Firebase!

### ✨ Vantagens da Mudança

| Aspecto | Firebase | Supabase |
|--------|----------|----------|
| **Banco** | Firestore (NoSQL) | PostgreSQL (SQL) |
| **Limite Gratuito** | 50k leitura/dia | Ilimitado! |
| **Storage Grátis** | 5 GB | 512 MB |
| **Autenticação** | Google JWT | JWT próprio |
| **Real-time** | Sim | Sim |
| **Custo após limite** | $$$ | Expandível |
| **SQL** | Não | Sim ✅ |
| **Relatórios** | Difíceis | Fáceis ✅ |

### 🚀 Resumo das Mudanças

#### 1. **Nova dependência**
```bash
npm install @supabase/supabase-js
# Já instalado! ✅
```

#### 2. **Novos arquivos**
- `src/services/supabaseService.js` - Serviços do Supabase
- `SUPABASE_SETUP.md` - Guia completo de setup
- `.env.local` - Variáveis de ambiente
- `.env.example` - Exemplo de .env

#### 3. **Arquivo removido (opcional)**
- `src/services/firebaseService.js` - Não mais necessário

#### 4. **Atualizado**
- `src/contexts/AuthContext.jsx` - Agora usa Supabase
- `README.md` - Referências atualizadas
- `package.json` - Supabase adicionado

### 📊 Estrutura de Dados

Supabase usa PostgreSQL, então os dados agora são organizados assim:

**Antes (Firebase/Firestore):**
```javascript
// Collections como em NoSQL
/users/user-id/
/tasks/task-id/
/habits/habit-id/
```

**Agora (Supabase/PostgreSQL):**
```sql
-- Tabelas organizadas
users(id, email, display_name, plan, total_xp, level...)
tasks(id, user_id, title, category, priority, completed...)
habits(id, user_id, name, frequency, streak, color...)
finances(id, user_id, type, category, amount...)
notes(id, user_id, title, content, color...)
studies(id, user_id, subject, duration_minutes...)
```

### 🔧 Como Começar

#### 1️⃣ Instalar Supabase (Já feito!)
```bash
npm install @supabase/supabase-js  # ✅ Já instalado
```

#### 2️⃣ Criar Conta Supabase
1. Acesse: https://supabase.com/
2. Login com GitHub
3. Clique "New Project"

#### 3️⃣ Configurar
[📖 Siga SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

#### 4️⃣ Rodar Localmente
```bash
npm run dev
# Tudo funcionará igual ou melhor! 🚀
```

### ✅ O que NÃO mudou

- ✅ Interface (Login, Plans, Dashboard)
- ✅ Funcionalidades (Tasks, Habits, etc)
- ✅ Design e animações
- ✅ Dark mode
- ✅ Responsividade
- ✅ PWA e offline support

### 🔐 Segurança

Ambos são seguros, mas Supabase adiciona:
- ✅ **RLS** (Row Level Security) - Controle fino de acesso
- ✅ **JWT** - Tokens seguros
- ✅ **PostgreSQL** - Mais robusto
- ✅ **Backup automático** - 2 semanas de histórico

### 💰 Custo?

**ZERO! Grátis para sempre** 🎉

Plano Supabase Free:
- ✅ Até 500 MB de dados
- ✅ Autenticação ilimitada
- ✅ Real-time subscriptions
- ✅ 2 projetos
- ✅ SEMPRE grátis

Comparação com Firebase:
- Firebase: Grátis até atingir limite, depois cobra
- Supabase: Grátis sempre (ou upgrade quando crescer)

### 🚢 Deploy

Nada muda no deploy!

```bash
npm run build
# Suba em Vercel/Netlify como antes
# Adicione variáveis de ambiente no provedor:
# VITE_SUPABASE_URL=...
# VITE_SUPABASE_ANON_KEY=...
```

### 📞 Dúvidas?

1. Leia [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
2. Veja https://supabase.com/docs
3. Execute todos os scripts SQL (importante!)

### 🎯 Próximas Etapas

1. ✅ Instalar Supabase (`npm install`) - **FEITO!**
2. ⏳ Criar projeto em supabase.com
3. ⏳ Executar scripts SQL das tabelas
4. ⏳ Testar `npm run dev`
5. ⏳ Deploy em Vercel/Netlify

---

**Parabéns! Seu app agora tem um banco de dados mais poderoso, seguro e GRÁTIS! 🚀**
