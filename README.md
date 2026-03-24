# 🎯 Focus Life - Transforme Sua Vida em 28 Dias

[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20Free-2cc650)](https://supabase.com/)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.0-purple)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

> 🚀 **Um aplicativo profissional de produtividade com autenticação, banco PostgreSQL GRÁTIS e sistema de gamificação**

Um aplicativo web moderno e responsivo construído com **React + Vite + Supabase** que integra produtividade, estudos, finanças e gestão de vida em um só lugar!

## ✨ Características Principais

### 🔐 **Autenticação & Segurança**
- ✅ Login/Cadastro com Email + Senha via Firebase
- ✅ Autenticação segura com tokens
- ✅ Sistema de Planos (Gratuito, Básico, Pro, Premium)
- ✅ Dados criptografados no Firestore
- ✅ Proteção de rotas autenticadas
- ✅ Tela de carregamento minimalista com animação

### 🎯 **7 Módulos Principais**

#### **Dashboard** 📈
- Visão geral de todas as atividades
- Estatísticas de progresso
- XP ganho no dia
- Resumo de hábitos completos

#### **Tarefas** ✅
- Criar/editar/deletar tarefas
- Priorização (Alta, Normal, Baixa)
- Categorias personalizadas
- Marcar como concluído
- **Ganha 10 XP** ao completar

#### **Hábitos** 🔄
- Rastreamento de sequência (streak)
- Marcação visual de conclusão
- Histórico de progresso
- Metas periódicas
- **Ganha 5 XP** por hábito completado

#### **Estudos** 📚
- ⏱️ **Pomodoro Timer Funcional** (25 min trabalho + 5 min pausa)
- Gerenciar disciplinas
- Rastrear horas estudadas
- Metas de estudo
- **Ganha 20 XP** por sessão completa

#### **Finanças** 💰
- Registrar receitas e despesas
- Categorizar movimentações
- Visualizar gráficos
- Orçamento pessoal
- **Ganha 15 XP** por transação

#### **Notas** 📝
- Criar notas com títulos e descrições
- Visualização em grid responsivo
- Edição rápida
- Armazenamento seguro em Firestore

#### **Gamificação** 🎮
- Sistema de XP por atividades
- Níveis progressivos (1-100)
- Conquistas/Achievements
- Emblemas especiais
- Placar de progresso

### 🎨 **Design & UX**
- ✅ **Dark Mode** automático
- ✅ **Responsivo 100%** (320px - 1920px+)
- ✅ **Animações suaves** com Framer Motion
- ✅ **Safe Areas** para notch devices (iPhone)
- ✅ **Acessibilidade** (44px touch targets)
- ✅ **PWA** com service worker
- ✅ Suporte offline

## 🚀 Começando Rápido

### 1️⃣ Pré-Requisitos
- Node.js 16+ instalado
- npm ou yarn
- Conta Firebase gratuita

### 2️⃣ Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/focus-life.git
cd focus-life

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse: http://localhost:5173

### 3️⃣ Configurar Supabase (100% GRÁTIS!)

[📖 Guia Completo de Setup](./SUPABASE_SETUP.md)

**Resumo:**
1. Crie conta em https://supabase.com/ (com GitHub)
2. Crie novo projeto (region: São Paulo)
3. Copie URL e Chave pública
4. Cole em `.env.local`:
```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-aqui
```
5. Execute scripts SQL das tabelas (veja SUPABASE_SETUP.md)
6. Pronto! 🎉

### 4️⃣ Deploy

```bash
npm run build
# Faça upload da pasta `dist/` para Vercel, Netlify ou Firebase Hosting
```

[📖 Guia Completo de Deploy](./DEPLOYMENT.md)

## 🔓 Fluxo de Autenticação

```
LOADING → (Verifica login) ↓
         ├─ Sim → VERIFICAR PLANO → DASHBOARD
         └─ Não → LOGIN → PLANS → DASHBOARD
```

## 💳 Sistema de Planos

| Plano | Preço | Recursos |
|-------|-------|----------|
| **Gratuito** | Grátis | 5 tarefas, 3 hábitos, Pomodoro básico |
| **Básico** | R$ 9,90/mês | Ilimitado, Relatórios básicos |
| **Pro** | R$ 19,90/mês | Tudo + Avanços, Integração agenda ⭐ |
| **Premium** | R$ 29,90/mês | Tudo + Suporte prioritário, API |

## 🎮 Sistema de XP

| Atividade | XP |
|-----------|-----|
| Completar Tarefa | 10 |
| Completar Hábito | 5 |
| Sessão Pomodoro | 20 |
| Streak 7 dias | 50 |

## 📁 Estrutura do Projeto

```
focus-life/
├── public/
│   ├── manifest.json        # PWA
│   └── sw.js               # Service Worker
├── src/
│   ├── components/          # Componentes
│   │   ├── LoadingScreen.jsx
│   │   ├── Button, Card, Input, Modal, etc.
│   ├── contexts/            # Auth Context
│   │   └── AuthContext.jsx
│   ├── pages/              # Páginas
│   │   ├── Login.jsx
│   │   ├── Plans.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Tasks, Habits, Studies, etc.
│   ├── services/           # Supabase + Storage
│   │   ├── supabaseService.js
│   │   └── storageService.js
│   ├── styles/             # CSS
│   ├── hooks/              # Custom hooks
│   ├── App.jsx
│   └── main.jsx
├── SUPABASE_SETUP.md       # 📖 Banco de dados
├── DEPLOYMENT.md           # 📖 Deploy Guide
├── package.json
└── README.md
```

## 🛠️ Scripts

```bash
npm run dev          # Dev server
npm run build        # Build produção
npm run preview      # Preview build
npm run lint         # ESLint
```

## 🔐 Segurança

- ✅ Autenticação Supabase com JWT seguro
- ✅ PostgreSQL com RLS (Row Level Security)
- ✅ Dados privados por usuário
- ✅ Sem armazenamento de senhas (Supabase cuida)
- ✅ HTTPS em produção
- ✅ 512 MB de dados criptografados

## 📱 Responsividade

| Dispositivo | Resolução | Status |
|-----------|-----------|--------|
| Mobile | 320-480px | ✅ Otimizado |
| Tablet | 481-768px | ✅ Otimizado |
| Desktop | 769px+ | ✅ Otimizado |

## 📚 Documentação

- [� SUPABASE_SETUP.md](./SUPABASE_SETUP.md) - Como configurar banco GRÁTIS
- [📖 DEPLOYMENT.md](./DEPLOYMENT.md) - Como publicar web e APK
- [README.md](./README.md) - Documentação principal do projeto

## 🤝 Contribuindo

Pull requests são bem-vindos!

```bash
git checkout -b feature/seu-feature
git commit -m 'Add seu-feature'
git push origin feature/seu-feature
```

## 📄 Licença

MIT - veja [LICENSE](LICENSE)

## 👥 Autor

Desenvolvido com ❤️ para quem quer transformar sua vida

## 🙏 Agradecimentos

- React & Vite
- Firebase
- Comunidade open source

---

**Pronto para começar? [Faça login agora! 🚀](http://localhost:5173)**
