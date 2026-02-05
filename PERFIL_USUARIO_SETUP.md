# ✅ PERFIL DE USUÁRIO - CONFIGURAÇÃO COMPLETA

## 🎯 O QUE FOI CORRIGIDO

**Problema anterior:**
- Dados do perfil salvos apenas no `localStorage`
- Alterações não persistiam no banco de dados
- Informações não sincronizadas entre dispositivos

**Solução implementada:**
- ✅ Tabela `profiles` no Supabase
- ✅ API `/api/profile` para GET e PUT
- ✅ Página de configurações integrada com Supabase
- ✅ Dados persistidos no banco de dados
- ✅ Sincronização automática

---

## 📋 PASSO 1: CRIAR TABELA NO SUPABASE

### 1.1. Acessar Supabase Dashboard
1. Vá para: https://supabase.com/dashboard
2. Selecione seu projeto
3. No menu lateral, clique em **SQL Editor**

### 1.2. Executar Script SQL
1. Clique em **New Query**
2. Copie todo o conteúdo do arquivo: `supabase_profiles_schema.sql`
3. Cole no editor SQL
4. Clique em **Run** (ou pressione `Ctrl/Cmd + Enter`)

### 1.3. Verificar Criação
Você deve ver:
```
✓ Success. No rows returned
```

Para confirmar, vá em **Table Editor** e verifique se a tabela `profiles` aparece.

---

## 🔧 ESTRUTURA CRIADA

### Tabela `profiles`

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | UUID | ID do usuário (referência a `auth.users`) |
| `name` | TEXT | Nome completo |
| `email` | TEXT | Email |
| `institution` | TEXT | Nome da instituição |
| `role` | TEXT | Função (coordinator, admin, etc.) |
| `email_notifications` | BOOLEAN | Ativar notificações por email |
| `created_at` | TIMESTAMPTZ | Data de criação |
| `updated_at` | TIMESTAMPTZ | Última atualização |

### Recursos Implementados

1. **Row Level Security (RLS)**
   - Usuários só podem ver/editar o próprio perfil
   - Modo dev permite acesso total (remover em produção)

2. **Trigger Automático**
   - Cria perfil automaticamente quando novo usuário se registra
   - Preenche com dados do `auth.users`

3. **Auto-update de `updated_at`**
   - Campo atualizado automaticamente em cada modificação

---

## 🚀 API CRIADA

### `GET /api/profile`
**Busca dados do perfil do usuário logado**

```typescript
const response = await fetch('/api/profile');
const profile = await response.json();

// Retorna:
// {
//   id: "uuid",
//   name: "João Silva",
//   email: "joao@exemplo.com",
//   institution: "Universidade X",
//   email_notifications: true,
//   created_at: "2024-01-01T00:00:00Z",
//   updated_at: "2024-01-01T00:00:00Z"
// }
```

### `PUT /api/profile`
**Atualiza dados do perfil**

```typescript
const response = await fetch('/api/profile', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'João Silva Atualizado',
    email: 'joao.novo@exemplo.com',
    institution: 'Nova Universidade',
    email_notifications: false,
  }),
});

const result = await response.json();
// {
//   message: "Perfil atualizado com sucesso!",
//   profile: { ... }
// }
```

---

## 🎨 PÁGINA DE CONFIGURAÇÕES ATUALIZADA

### O que mudou:

**Antes:**
```typescript
// Salvava apenas no localStorage
localStorage.setItem('user_name', name);
```

**Agora:**
```typescript
// Salva no Supabase via API
await fetch('/api/profile', {
  method: 'PUT',
  body: JSON.stringify({ name, email, ... })
});
```

### Novos Recursos:

1. **Loading State**
   - Spinner enquanto carrega dados do banco

2. **Save Feedback**
   - Mensagem de sucesso animada após salvar
   - Indicador visual com ícone de check

3. **Error Handling**
   - Mensagens de erro claras
   - Fallback para dados padrão se falhar

4. **Validação**
   - Campos obrigatórios
   - Validação de email

---

## 🧪 COMO TESTAR

### 1. Executar o SQL no Supabase
```bash
# Siga o PASSO 1 acima
```

### 2. Iniciar servidor local
```bash
npm run dev
```

### 3. Acessar configurações
```
http://localhost:3000/dashboard/settings
```

### 4. Testar fluxo completo

**Teste 1: Carregar dados**
- Acesse a página
- Deve aparecer um loader
- Depois, campos preenchidos com dados do banco (ou padrões)

**Teste 2: Editar e salvar**
1. Mude o nome para "Teste de Nome"
2. Mude a instituição para "Universidade Teste"
3. Clique em "Salvar alterações"
4. Deve aparecer: "Salvo com sucesso!" ✅
5. Recarregue a página (`F5`)
6. Os dados devem persistir!

**Teste 3: Verificar no Supabase**
1. Vá para Supabase → **Table Editor**
2. Abra a tabela `profiles`
3. Veja os dados salvos lá!

---

## 📊 MODO DE DESENVOLVIMENTO

A API está preparada para funcionar **sem autenticação completa** durante o desenvolvimento:

- Se não houver usuário autenticado, busca o primeiro perfil
- Se não houver perfis, cria um com ID temporário
- Permite testar sem configurar Supabase Auth completo

**IMPORTANTE:** Em produção, remova a política `"Dev mode: allow all"`:

```sql
-- Executar no Supabase SQL Editor em produção:
DROP POLICY "Dev mode: allow all" ON public.profiles;
```

---

## 🔒 SEGURANÇA

### Políticas RLS Ativas:

1. **SELECT**: Usuários só veem o próprio perfil
   ```sql
   USING (auth.uid() = id)
   ```

2. **UPDATE**: Usuários só editam o próprio perfil
   ```sql
   USING (auth.uid() = id)
   WITH CHECK (auth.uid() = id)
   ```

3. **INSERT**: Usuários só criam o próprio perfil
   ```sql
   WITH CHECK (auth.uid() = id)
   ```

---

## ✅ CHECKLIST DE VERIFICAÇÃO

- [ ] Script SQL executado no Supabase
- [ ] Tabela `profiles` aparece no Table Editor
- [ ] Servidor local rodando (`npm run dev`)
- [ ] Página de configurações carrega sem erros
- [ ] Alterações no nome são salvas
- [ ] Alterações no email são salvas
- [ ] Alterações na instituição são salvas
- [ ] Mensagem "Salvo com sucesso!" aparece
- [ ] Dados persistem após recarregar página (`F5`)
- [ ] Dados visíveis na tabela `profiles` do Supabase

---

## 🐛 TROUBLESHOOTING

### Erro: "Perfil não encontrado"
**Solução:** Execute o SQL para criar a tabela `profiles`

### Erro: "permission denied for table profiles"
**Solução:** Verifique se as políticas RLS foram criadas corretamente

### Dados não aparecem após salvar
**Solução:** 
1. Abra o console do navegador (`F12`)
2. Veja se há erros na aba "Network"
3. Verifique se a resposta da API foi 200 OK

### Campos aparecem vazios
**Solução:** 
- A tabela `profiles` pode estar vazia
- Os dados padrão serão exibidos
- Preencha e salve para criar o primeiro registro

---

## 📁 ARQUIVOS CRIADOS/MODIFICADOS

### Novos:
- ✅ `supabase_profiles_schema.sql` - Schema da tabela
- ✅ `app/api/profile/route.ts` - API GET e PUT
- ✅ `PERFIL_USUARIO_SETUP.md` - Esta documentação

### Modificados:
- ✅ `app/dashboard/settings/page.tsx` - Integração com Supabase

---

## 🎯 RESULTADO FINAL

**Fluxo Completo:**
```
Usuário acessa configurações
         ↓
     GET /api/profile
         ↓
   Busca dados no Supabase
         ↓
   Preenche formulário
         ↓
   Usuário edita campos
         ↓
   Clica em "Salvar"
         ↓
     PUT /api/profile
         ↓
   Atualiza no Supabase
         ↓
  Mostra "Salvo com sucesso!"
         ↓
   Dados persistidos! ✅
```

---

**Agora suas configurações de perfil estão 100% integradas com o Supabase!** 🎉
