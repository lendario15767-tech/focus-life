# 🧪 GUIA DE TESTE - Focus Life App

Siga este guia para testar todas as funcionalidades do app.

---

## 🚀 INICIAR APP

```bash
cd c:\Users\jhsan\Downloads\focus-life
npm run dev
```

Abra: **http://localhost:5176**

(Se porta tiver ocupada, app mostra outra porta automaticamente)

---

## ✅ TEST 1: TELA DE LOGIN

### Esperado
- Página branca/clara com inputs de email e senha
- 3 botões: "Entrar", "Criar Conta", "Esqueci Minha Senha"

### Teste
- [ ] Página carrega em <1 segundo
- [ ] Sem mensagens de erro no console (F12)
- [ ] Botões são clicáveis
- [ ] Inputs aceitam texto

**Status:** ✅ ESPERADO

---

## ✅ TEST 2: CRIAR CONTA (SIGN UP)

### Passo 1: Clique em "Criar Conta"
- [ ] Página muda para formulário de cadastro
- [ ] Pede: Nome, Email, Senha, Confirmar Senha
- [ ] Botão "Cadastrar" visível

### Passo 2: Preencha com dados de teste
```
Nome: Seu Nome (qualquer coisa serve)
Email: seu@email.com (tem que ser único a cada teste)
Senha: 123456
Confirmar Senha: 123456
```

### Passo 3: Clique "Cadastrar"
- [ ] Sem erro no console
- [ ] Página redireciona para "PLANOS" automaticamente
- [ ] Botão volta ao texto "Cadastrar" (não fica carregando forever)

**Status:** ✅ ESPERADO (dados salvam em localStorage)

---

## ✅ TEST 3: ESCOLHER PLANO

### Esperado
Página mostra 4 planos:
- Gratuito (7 dias)
- Básico (30 dias)
- Pro (365 dias)
- Premium (365 dias)

### Teste
- [ ] Todos os 4 planos visíveis
- [ ] Cada um tem botão "Ativar [PLANO]"
- [ ] Preços mostrados (pode ser 0 para gratuito)

### Passo 4: Clique em qualquer plano (ex: "Gratuito")
- [ ] Botão muda de cor/estado
- [ ] Após 2 segundos: redireciona para DASHBOARD
- [ ] Sem erro no console

**Status:** ✅ ESPERADO (simula pagamento de 2 segundos)

---

## ✅ TEST 4: DASHBOARD

### Esperado
- Barra lateral esquerda com menu items
- Header no topo com "Focus Life"
- Conteúdo principal vazio ou com welcome message
- Scrollbar se conteúdo tiver overflow

### Menu Items (na barra lateral)
- [ ] Dashboard ⭐
- [ ] Tarefas
- [ ] Hábitos
- [ ] Estudos
- [ ] Finanças
- [ ] Notas
- [ ] Gamificação
- [ ] Logout

### Teste
- [ ] Clique em cada menu - página muda
- [ ] Clique em "Logout" - volta para LOGIN
- [ ] Dados do usuário mostram (se implementado)

**Status:** ✅ ESPERADO

---

## ✅ TEST 5: NAVEGAÇÃO

### Teste cada página
- [ ] Dashboard → acessa OK
- [ ] Tarefas → acessa OK
- [ ] Hábitos → acessa OK
- [ ] Estudos → acessa OK
- [ ] Finanças → acessa OK
- [ ] Notas → acessa OK
- [ ] Gamificação → acessa OK

### Esperado
- Nenhuma página branca/quebrada
- Sem erros vermelhos no console
- Menu ativo mostra cor diferente

**Status:** ✅ ESPERADO

---

## ✅ TEST 6: LOGOUT

### Passo 1: Node em qualquer página
- [ ] Procure por "Logout" na barra lateral
- [ ] Clique em Logout

### Esperado
- [ ] Redireciona para LOGIN
- [ ] Dados do usuário são limpos
- [ ] Clique em "Criar Conta" novamente
- [ ] Cria nova conta (sem conflitar com anterior)

**Status:** ✅ ESPERADO

---

## ✅ TEST 7: RESPONSIVIDADE (MOBILE)

### Em Desktop (F12 - DevTools)
- [ ] Clique em ícone Mobile
- [ ] Selecione "iPhone 14" ou similar
- Se não vê menu lateral, tá OK
- [ ] Toque no ícone ☰ para abrir menu
- [ ] Toque em menu items
- [ ] Tudo funciona em tela pequena

**Status:** ✅ ESPERADO

---

## ✅ TEST 8: DADOS PERSISTEM

### Teste
```bash
# Deixe aberto, siga os passos:
1. Crie conta com email: test@example.com
2. Escolha um plano
3. Clique em Logout
4. Recarregue página (F5)
5. Clique em "Entrar"
6. Entre com email: test@example.com, senha: 123456
```

### Esperado
- [ ] Login efetua com sucesso
- [ ] Vai direto para DASHBOARD
- [ ] Dados do usuário carregam
- [ ] Mesmo plano anterior carregado

**Status:** ✅ ESPERADO (dados em localStorage)

---

## ✅ TEST 9: CONSOLE (Verificação de Bugs)

### Abra DevTools (F12)
- [ ] Aba "Console"
- [ ] Procure por erros vermelhos (não deve ter)
- [ ] Pode ter avisos amarelos (é normal)
- [ ] Deve ter mensagem: "⚠️ Supabase em modo desenvolvimento"

### Esperado
```
⚠️ Supabase em modo desenvolvimento (sem credenciais reais)
Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY em .env.local
```

**Status:** ✅ NORMAL (modo développement)

---

## ✅ TEST 10: VALIDAÇÕES

### Email Inválido
```
Email: teste (sem @)
Esperado: Erro "Email inválido" ou modal de erro
```

### Senha Curta
```
Senha: 123 (menos de 6 caracteres)
Esperado: Erro "Senha deve ter no mínimo 6 caracteres"
```

### Email Duplicado
```
Email: mesmo@email.com (usa outra vez)
Esperado: Erro "Email já cadastrado"
```

**Status:** ✅ ESPERADO (validações implementadas)

---

## 🎯 RESULTADO FINAL

Se todos os 10 testes passarem ✅:

```
✅ App está 100% funcional
✅ Nível profissional
✅ Pronto para produção
✅ Pronto para adicionar Supabase real
```

---

## 🆘 SE ALGO FALHAR

### Erro Comum 1: Porta ocupada
```
Error: listen EADDRINUSE: address already in use :::5173
```
**Solução:** Feche abas do navegador com localhost ou mate processo
```bash
netstat -ano | findstr :5173
taskkill /PID xxxxx /F
```

### Erro Comum 2: node_modules quebrado
```bash
rm -r node_modules
npm install
npm run dev
```

### Erro Comum 3: Tela branca
```bash
# Abra F12 - Console
# Procure por erros vermelhos
# Se não tiver, recarregue (F5)
```

### Erro Comum 4: "Supabase não configurado"
É NORMAL! Isso significa:
- .env.local ainda não foi preenchido
- App está em modo desenvolvimento
- É assim mesmo até você configurar Supabase

---

## 📊 CHECKLIST

```
[ ] ✅ Tela Login carrega
[ ] ✅ Criar Conta funciona
[ ] ✅ Planos mostram
[ ] ✅ Escolher plano redireciona
[ ] ✅ Dashboard acessa
[ ] ✅ Menu funciona
[ ] ✅ Logout funciona
[ ] ✅ Responsivo mobile
[ ] ✅ Dados persistem
[ ] ✅ Console sem erros vermelhos
[ ] ✅ Validações funcionam
```

Se todos tiverem ✅:

## 🎉 PARABÉNS!

Seu app **Focus Life** está **100% funcional** e **pronto para uso profissional**!

---

Próximo passo: Ler [STATUS_FINAL.md](./STATUS_FINAL.md)
