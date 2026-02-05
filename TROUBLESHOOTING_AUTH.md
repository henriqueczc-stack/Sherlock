# 🔧 Troubleshooting - Erro 400 no Login

## ❌ Erro Atual

```
POST https://ccixagdtovvyitikewhw.supabase.co/auth/v1/token?grant_type=password 400 (Bad Request)
```

## 🔍 Causa Provável

Este erro 400 indica que o **Email Authentication não está habilitado** no Supabase ou há um problema com as configurações.

---

## ✅ Solução Passo a Passo

### 1. Habilitar Email Authentication no Supabase

1. **Acesse o Supabase Dashboard:**
   - Vá em: https://supabase.com/dashboard
   - Selecione seu projeto: `ccixagdtovvyitikewhw`

2. **Vá em Authentication → Providers:**
   - No menu lateral, clique em **Authentication**
   - Clique em **Providers**

3. **Habilite Email Provider:**
   - Procure por **"Email"** na lista
   - Clique para expandir
   - **Habilite** o toggle "Enable Email provider"
   - Configure:
     ```
     ✅ Enable Email provider
     ✅ Confirm email (DESABILITE para testes)
     ✅ Secure email change (pode deixar habilitado)
     ```
   - Clique em **Save**

### 2. Desabilitar Confirmação de Email (Para Testes)

Para facilitar os testes iniciais:

1. Em **Authentication → Providers → Email**
2. **DESABILITE** a opção **"Confirm email"**
3. Isso permite criar contas sem precisar confirmar o email
4. Clique em **Save**

### 3. Verificar URLs de Redirecionamento

1. Vá em **Authentication → URL Configuration**
2. Configure:

   ```
   Site URL: http://localhost:3000

   Redirect URLs (adicione estas):
   http://localhost:3000/*
   http://localhost:3000/auth/callback
   http://localhost:3000/dashboard
   ```

3. Clique em **Save**

---

## 🧪 Testar Novamente

Após fazer as configurações acima:

1. **Limpe o cache do navegador** (Ctrl+Shift+Delete)
2. **Recarregue a página** (F5)
3. **Tente criar uma nova conta:**
   - Nome: Teste
   - Email: teste@example.com
   - Senha: 123456
4. **Clique em "Criar Conta"**

---

## 🔍 Verificar se Funcionou

### No Supabase Dashboard:

1. Vá em **Authentication → Users**
2. Você deve ver o usuário criado
3. Se aparecer, significa que funcionou!

### No Console do Navegador:

1. Abra DevTools (F12)
2. Vá na aba **Network**
3. Tente fazer login
4. Procure pela requisição `token?grant_type=password`
5. Deve retornar **200 OK** em vez de 400

---

## 🚨 Problemas Comuns

### Erro: "Email not confirmed"

**Solução:** Desabilite "Confirm email" nas configurações

### Erro: "Invalid login credentials"

**Solução:**

- Verifique se o email/senha estão corretos
- Ou crie uma nova conta

### Erro: "User already registered"

**Solução:**

- Use outro email
- Ou faça login com o email existente

### Ainda dá erro 400

**Solução:**

1. Verifique se o Email Provider está REALMENTE habilitado
2. Aguarde 1-2 minutos após salvar as configurações
3. Limpe o cache do navegador
4. Tente novamente

---

## 📸 Checklist Visual

Ao acessar **Authentication → Providers → Email**, você deve ver:

```
Email
├── ✅ Enable Email provider (DEVE ESTAR LIGADO)
├── ⬜ Confirm email (DESLIGADO para testes)
├── ✅ Secure email change (pode ficar ligado)
└── [Save] (clique para salvar)
```

---

## 🎯 Próximos Passos

Depois que o Email Auth estiver funcionando:

1. ✅ Teste criar conta
2. ✅ Teste fazer login
3. ✅ Teste logout
4. ✅ (Opcional) Habilite "Confirm email" novamente
5. ✅ (Opcional) Configure Google OAuth

---

**Siga estes passos e tente novamente!** 🚀
