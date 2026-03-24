# 🚀 Supabase Setup - Banco de Dados Gratuito

## Focus Life - Configuração Supabase (100% GRATUITO)

### ✨ Por que Supabase?

- ✅ **GRÁTIS para sempre** - Sem cobranças
- ✅ **512 MB de dados** (suficiente para app completo)
- ✅ **PostgreSQL real** (muito mais poderoso que Firestore)
- ✅ **Autenticação JWT segura**
- ✅ **Real-time subscriptions**
- ✅ **Backup automático**
- ✅ **API REST + GraphQL**

### 🎯 Comparação: Supabase vs Firebase

| Feature | Supabase | Firebase |
|---------|----------|----------|
| **Banco de Dados** | PostgreSQL (512 MB) | Firestore (50k leitura/dia) |
| **Autenticação** | JWT | Token Google |
| **Custo** | GRÁTIS sempre | Paga depois da cota |
| **Escalabilidade** | Ilimitada | Limitada |
| **Performance** | ⚡⚡⚡ | ⚡⚡ |

---

## 📘 Setup Passo a Passo

### 1️⃣ Criar Projeto Supabase

1. Acesse: https://supabase.com/
2. Clique em **"Start your project"**
3. Faça login com GitHub (ou email)
4. Clique em **"New project"**
5. Escolha:
   - **Name**: `focus-life`
   - **Region**: `South America (São Paulo)` (mais rápido)
   - **Password**: Qualquer senha forte
6. Clique em **"Create new project"**
7. Aguarde ~2 minutos de deploy

### 2️⃣ Copiar Credenciais

Após projeto criado:

1. Vá para **Settings** (engrenagem) → **API**
2. Copie:
   - **Project URL**: `https://seu-projeto.supabase.co`
   - **Anon Public Key**: `eyJh...` (chave pública)

3. Abra `.env.local` e preencha:
```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJ...
```

4. **NUNCA compartilhe a chave!**

### 3️⃣ Criar Tabelas no Banco

Vá para **SQL Editor** e execute o script abaixo:

#### A. Tabela `auth.users` (automática)
Supabase cria automaticamente quando você faz sign-up.

#### B. Tabela `users` (perfil do usuário)

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email VARCHAR(255) NOT NULL UNIQUE,
  display_name VARCHAR(255),
  plan VARCHAR(50) DEFAULT 'free',
  plan_expires_at TIMESTAMP,
  plan_activated_at TIMESTAMP,
  total_xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Criar índices para melhor performance
CREATE INDEX idx_users_id ON users(id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_plan ON users(plan);
```

#### C. Tabela `tasks` (tarefas)

```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  priority VARCHAR(20) DEFAULT 'normal',
  completed BOOLEAN DEFAULT false,
  due_date DATE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_completed ON tasks(completed);
```

#### D. Tabela `habits` (hábitos)

```sql
CREATE TABLE habits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  frequency VARCHAR(50) DEFAULT 'daily',
  streak INTEGER DEFAULT 0,
  color VARCHAR(20) DEFAULT '#6C63FF',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_habits_user_id ON habits(user_id);
```

#### E. Tabela `completed_habits` (histórico)

```sql
CREATE TABLE completed_habits (
  id SERIAL PRIMARY KEY,
  habit_id UUID NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  completed_date DATE DEFAULT NOW()
);

CREATE INDEX idx_completed_date ON completed_habits(completed_date);
```

#### F. Tabela `finances` (finanças)

```sql
CREATE TABLE finances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(20) NOT NULL, -- 'income' ou 'expense'
  category VARCHAR(100),
  amount DECIMAL(10, 2) NOT NULL,
  description TEXT,
  date DATE DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_finances_user_id ON finances(user_id);
CREATE INDEX idx_finances_type ON finances(type);
```

#### G. Tabela `notes` (notas)

```sql
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255),
  content TEXT,
  color VARCHAR(20) DEFAULT '#FFFFFF',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notes_user_id ON notes(user_id);
```

#### H. Tabela `studies` (estudos)

```sql
CREATE TABLE studies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject VARCHAR(255),
  duration_minutes INTEGER,
  date DATE DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_studies_user_id ON studies(user_id);
```

### 4️⃣ Configurar Regras de Segurança (RLS)

**IMPORTANTE**: Proteger os dados!

1. Vá para **SQL Editor**
2. Copie e execute:

```sql
-- Habilitar RLS (Row Level Security)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE finances ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE studies ENABLE ROW LEVEL SECURITY;

-- Política: Usuários só podem ver seus próprios dados
CREATE POLICY "Users can view their own data"
ON users FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Users can update their own data"
ON users FOR UPDATE
USING (auth.uid() = id);

-- Usar para tasks, habits, finances, notes, studies também
CREATE POLICY "Users can view own tasks"
ON tasks FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create own tasks"
ON tasks FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own tasks"
ON tasks FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own tasks"
ON tasks FOR DELETE
USING (auth.uid() = user_id);

-- Repetir para habits, finances, notes, studies...
```

### 5️⃣ Habilitar Autenticação por Email

1. Vá para **Authentication** → **Providers**
2. Certifique-se de que **Email** está habilitado
3. Clique em **Save**

### 6️⃣ Testar a Aplicação

```bash
cd focus-life
npm run dev
```

1. Acesse http://localhost:5173
2. Clique em **Cadastro**
3. Preencha:
   - Nome: Seu Nome
   - Email: seu@email.com
   - Senha: qualquer coisa com 6+ caracteres
4. Confirmar e fazer login
5. Escolher um plano
6. Acessar o Dashboard! 🎉

---

## 🔒 Segurança

### ✅ O que está seguro:

- Senhas são hasheadas pelo Supabase
- Dados privados por usuário (RLS)
- Comunicação HTTPS criptografada
- Tokens JWT que expiram

### ⚠️ Boas práticas:

1. **Nunca** exponha a chave secreta (só use a anônima)
2. **Sempre** use HTTPS em produção
3. **Configure** CORS adequadamente
4. **Monitore** o uso no dashboard

---

## 💾 Backup & Restore

Supabase faz backup automático:

1. Vá para **Settings** → **Backups**
2. Veja histórico de backups
3. Faça restore com 1 clique

---

## 📊 Monitorar Uso

1. Dashboard Supabase → **Usage**
2. Veja:
   - Queries executadas
   - Storage usado
   - Conexões ativas
   - Logs de erro

---

## 🚀 Deploy em Produção

### Web (Vercel/Netlify)

1. Build:
```bash
npm run build
```

2. Deploy da pasta `dist/`

3. Variáveis de ambiente no provedor:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

### CORS Configuration

1. Supabase → **Settings** → **API**
2. Em "CORS Configuration", adicione seu domínio:
```
https://seu-domain.com
https://www.seu-domain.com
```

---

## 📚 Documentação

- **Supabase Official**: https://supabase.com/docs
- **Auth Docs**: https://supabase.com/docs/guides/auth
- **Database**: https://supabase.com/docs/guides/database
- **JavaScript Client**: https://supabase.com/docs/reference/javascript

---

## 🆘 Troubleshooting

### ❌ "Invalid API Key"

**Solução:**
- Verifique se a chave está em `.env.local`
- Use a **chave pública** (anon), não a secreta
- Reinicie o dev server

### ❌ "No user found"

**Solução:**
- A tabela `users` precisa ser criada manualmente
- Veja passo 3️⃣

### ❌ "Policy violation"

**Solução:**
- Habilite RLS (Row Level Security) conforme passo 4️⃣

### ❌ "CORS error"

**Solução:**
- Configure CORS em Settings → API
- Adicione seu domínio

---

## ✨ Dicas Extras

### 1. Resetar todos os dados
```sql
TRUNCATE TABLE tasks CASCADE;
TRUNCATE TABLE habits CASCADE;
TRUNCATE TABLE finances CASCADE;
TRUNCATE TABLE notes CASCADE;
TRUNCATE TABLE studies CASCADE;
```

### 2. Ver logs de erro
Dashboard → **Logs**

### 3. Query builder
Use `supabase.from('table').select()`

---

## 🎉 Parabéns!

Seu Focus Life agora tem um banco de dados **profissional, seguro e GRÁTIS para sempre!**

Próximos passos:
1. ✅ Deploy da aplicação
2. ✅ Integrar pagamento real (opcional)
3. ✅ Monitorar performance

**Happy coding! 🚀**
