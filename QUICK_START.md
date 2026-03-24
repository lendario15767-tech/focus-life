# 🎯 Configuração Rápida - Supabase + Focus Life

## 5 Passos para Começar

### 1️⃣ Criar Conta Supabase (2 minutos)

1. Acesse: https://supabase.com/
2. Clique "Sign Up"
3. Login com **GitHub** (mais rápido)
4. Clique "New Project"
5. Preencha:
   - **Name**: `focus-life`
   - **Database Password**: Qualquer senha forte
   - **Region**: `South America - São Paulo`
6. Clique "Create new project"
7. Aguarde ~2 minutos ⏳

### 2️⃣ Copiar Credenciais (1 minuto)

Após projeto criado:

1. Vá para **Settings** (engrenagem no canto) → **API**
2. Copie:
   - **Project URL**: `https://seu-projeto.supabase.co`
   - **anon public**: `eyJhbGciOi...` (chave longa)

### 3️⃣ Criar Tabelas (3 minutos)

1. Vá para **SQL Editor** (ícone SQL à esquerda)
2. Clique **"New Query"**
3. Copie e cole todo o conteúdo de [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) seção **3️⃣ Criar Tabelas**
4. Clique **"Run"** (botão verde)

**OU** se preferir mais simples, execute apenas:

```sql
-- Tabela de Usuários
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

-- Habilitar RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Política de segurança
CREATE POLICY "Users can view their own data"
ON users FOR SELECT
USING (auth.uid() = id);
```

💡 **Para tabelas completas, veja [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)**

### 4️⃣ Colocar Credenciais (1 minuto)

1. Abra `.env.local` no projeto
2. Preencha com suas credenciais do passo 2️⃣:
```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi... (a chave longa)
```

**Salve o arquivo!**

### 5️⃣ Testar (1 minuto)

```bash
npm run dev
```

1. Acesse: http://localhost:5173
2. Clique em **"Cadastro"**
3. Crie uma conta com:
   - Nome: Seu Nome
   - Email: seu@email.com
   - Senha: Qualquer coisa com 6+ caracteres
4. Pronto! ✅ Você está logado!

---

## ✅ Checklist Final

- [ ] Criar conta em supabase.com
- [ ] Criar novo projeto (região São Paulo)
- [ ] Copiar URL e chave
- [ ] Preencher `.env.local`
- [ ] Executar scripts SQL
- [ ] Testar `npm run dev`

---

## 🆘 Problemas?

### ❌ "Invalid API Key"

**Solução:** 
- Verifique se está em `.env.local` (não `.env`)
- Reinicie o servidor (`npm run dev`)
- Copie a chave pública, não a secreta!

### ❌ "Policy violation" ao registrar

**Solução:**
- Você criou as políticas RLS?
- Veja [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) passo 4️⃣

### ❌ Servidor não inicia

**Solução:**
```bash
rm -r node_modules
npm install
npm run dev
```

---

## 📚 Documentação Completa

Se precisar fazer mais:
- **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)** - Setup completo com todas as tabelas
- **[README.md](./README.md)** - Documentação do projeto
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Como publicar

---

## 🎉 Parabéns!

Seu Focus Life agora tem um banco de dados PROFISSIONAL e GRÁTIS!

**Próximos passos:**
1. ✅ Testar no app
2. ⏳ Deploy (Vercel/Netlify)
3. ⏳ Publicar APK (opcional)

---

**Qualquer dúvida, leia os guias acima!** 📖
