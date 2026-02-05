# 🔐 Autenticação com Supabase - Guia Completo

## ✅ O que foi implementado

### 📦 Componentes Criados:

1. **`components/AuthForm.tsx`** - Formulário de login/registro
2. **`components/ui/alert.tsx`** - Componente de alertas
3. **`app/auth/callback/route.ts`** - Callback para OAuth
4. **`middleware.ts`** - Proteção de rotas

### 🔧 Funcionalidades:

- ✅ Login com email/senha
- ✅ Registro de novos usuários
- ✅ Login com Google OAuth
- ✅ Logout
- ✅ Proteção de rotas (middleware)
- ✅ Redirecionamento automático

---

## 🚀 Configuração no Supabase

### 1. Habilitar Email Authentication

1. Acesse o **Supabase Dashboard**
2. Vá em **Authentication** → **Providers**
3. Habilite **Email**:
   - ✅ Enable Email provider
   - ✅ Confirm email (opcional)
   - ✅ Secure email change
   - Clique em **Save**

### 2. Configurar Google OAuth (Opcional)

1. Vá em **Authentication** → **Providers**
2. Clique em **Google**
3. Habilite o provider
4. Você precisa:
   - **Client ID** do Google Cloud Console
   - **Client Secret** do Google Cloud Console

#### Como obter credenciais do Google:

1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Vá em **APIs & Services** → **Credentials**
4. Clique em **Create Credentials** → **OAuth 2.0 Client ID**
5. Configure:
   - **Application type**: Web application
   - **Authorized redirect URIs**:
     ```
     https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback
     ```
6. Copie **Client ID** e **Client Secret**
7. Cole no Supabase Dashboard

### 3. Configurar URLs de Redirecionamento

1. Vá em **Authentication** → **URL Configuration**
2. Configure:
   - **Site URL**: `http://localhost:3000` (desenvolvimento)
   - **Redirect URLs**:
     ```
     http://localhost:3000/auth/callback
     http://localhost:3000/dashboard
     ```

Para produção, adicione suas URLs de produção.

---

## 🧪 Testar Autenticação

### 1. Criar Conta

1. Acesse: `http://localhost:3000`
2. Clique em **"Criar conta"**
3. Preencha:
   - Nome
   - Email
   - Senha (mínimo 6 caracteres)
4. Clique em **"Criar Conta"**
5. Verifique seu email (se confirmação estiver habilitada)

### 2. Fazer Login

1. Acesse: `http://localhost:3000`
2. Digite email e senha
3. Clique em **"Entrar"**
4. Você será redirecionado para `/dashboard`

### 3. Login com Google

1. Clique no botão **"Google"**
2. Faça login com sua conta Google
3. Autorize o aplicativo
4. Você será redirecionado para `/dashboard`

### 4. Logout

1. No dashboard, clique no avatar do usuário
2. Clique em **"Sair"**
3. Você será redirecionado para a página de login

---

## 🔒 Proteção de Rotas

O middleware protege automaticamente:

### Rotas Protegidas:

- `/dashboard/*` - Requer autenticação
- Se não autenticado → Redireciona para `/`

### Rotas Públicas:

- `/` - Página de login
- Se já autenticado → Redireciona para `/dashboard`

---

## 📊 Gerenciar Usuários no Supabase

### Ver Usuários:

1. Vá em **Authentication** → **Users**
2. Você verá todos os usuários cadastrados

### Ações Disponíveis:

- ✅ Ver detalhes do usuário
- ✅ Editar metadata
- ✅ Deletar usuário
- ✅ Enviar email de redefinição de senha

---

## 🎨 Personalização

### Customizar Formulário de Auth:

Edite `components/AuthForm.tsx`:

```typescript
// Mudar textos
<CardTitle>{isLogin ? "Entrar" : "Criar Conta"}</CardTitle>

// Adicionar campos
<Input
  id="phone"
  type="tel"
  placeholder="Telefone"
  // ...
/>

// Customizar validação
minLength={8} // Senha com 8 caracteres
```

### Customizar Emails:

1. Vá em **Authentication** → **Email Templates**
2. Edite os templates:
   - Confirm signup
   - Invite user
   - Magic Link
   - Change Email Address
   - Reset Password

---

## 🔧 Troubleshooting

### Erro: "Email not confirmed"

**Solução:** Desabilite confirmação de email ou verifique o email

### Erro: "Invalid login credentials"

**Solução:** Verifique email/senha ou crie nova conta

### Erro: "OAuth provider not configured"

**Solução:** Configure Google OAuth no Supabase Dashboard

### Middleware não funciona

**Solução:** Reinicie o servidor (`npm run dev`)

---

## 📚 Recursos Adicionais

- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [Next.js + Supabase](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- [OAuth Providers](https://supabase.com/docs/guides/auth/social-login)

---

## ✅ Checklist de Configuração

- [ ] Email Auth habilitado no Supabase
- [ ] Google OAuth configurado (opcional)
- [ ] URLs de redirecionamento configuradas
- [ ] Middleware funcionando
- [ ] Testado login/registro
- [ ] Testado logout
- [ ] Rotas protegidas funcionando

---

**Status:** ✅ **Autenticação Completa!**

Agora você tem um sistema de autenticação completo com:

- Login/Registro por email
- OAuth com Google
- Proteção de rotas
- Gerenciamento de sessão
