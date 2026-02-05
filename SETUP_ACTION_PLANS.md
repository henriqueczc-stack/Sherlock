# 🚀 Setup: Tabela de Planos de Ação

## ⚠️ ERRO ATUAL

```
"Could not find the table 'public.action_plans' in the schema cache"
```

**Causa:** A tabela `action_plans` ainda não foi criada no banco de dados Supabase.

---

## ✅ SOLUÇÃO: Criar a Tabela

### Passo 1: Acessar o Supabase

1. Abra o navegador
2. Acesse: https://supabase.com/dashboard
3. Faça login
4. Selecione seu projeto: **hustly_sherlock**

### Passo 2: Abrir o SQL Editor

1. No menu lateral esquerdo, clique em **SQL Editor**
2. Clique em **+ New query**

### Passo 3: Copiar e Executar o SQL

1. Abra o arquivo: `create_action_plans_table.sql`
2. **Copie TODO o conteúdo** (Ctrl/Cmd + A, depois Ctrl/Cmd + C)
3. **Cole no SQL Editor** do Supabase (Ctrl/Cmd + V)
4. Clique no botão **▶ RUN** (ou pressione Ctrl/Cmd + Enter)

### Passo 4: Verificar Criação

Você deve ver:

```
✅ Table created successfully!
```

**E na aba "Results":**

| table_name    | record_count |
|---------------|--------------|
| action_plans  | 0            |

---

## 🧪 Testar Após Criação

### No Terminal:

```bash
# Testar API de geração
curl -X POST http://localhost:3000/api/action-plans/generate

# Deve retornar algo como:
# {"success":true,"message":"IA gerou X planos...","created":X}
```

### No Navegador:

1. Acesse: http://localhost:3000/dashboard/actions
2. Clique no botão **"Gerar com IA"**
3. Confirme a geração
4. Aguarde 20-40 segundos
5. Veja os planos criados! ✨

---

## 📊 Estrutura da Tabela Criada

```sql
action_plans
├── id              (UUID) - ID único do plano
├── student_id      (UUID) - ID do aluno
├── title           (TEXT) - Título da ação
├── description     (TEXT) - Descrição detalhada
├── status          (TEXT) - todo | in_progress | scheduled | done | cancelled
├── priority        (TEXT) - low | medium | high | urgent
├── category        (TEXT) - academic | financial | engagement | personal | other
├── assigned_to     (UUID) - Responsável pela ação
├── created_by      (UUID) - Quem criou
├── due_date        (TIMESTAMPTZ) - Data limite
├── scheduled_date  (TIMESTAMPTZ) - Data agendada
├── completed_at    (TIMESTAMPTZ) - Data de conclusão
├── created_at      (TIMESTAMPTZ) - Data de criação
├── updated_at      (TIMESTAMPTZ) - Última atualização
└── tags            (TEXT[]) - Tags para filtrar
```

---

## 🔍 Verificar se a Tabela Existe

### Opção 1: No Supabase Dashboard

1. Vá em **Database** → **Tables**
2. Procure por `action_plans`
3. Deve aparecer na lista ✅

### Opção 2: Via SQL Editor

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name = 'action_plans';
```

**Resultado esperado:**

| table_name   |
|--------------|
| action_plans |

---

## 🛠️ Comandos Úteis

### Ver todos os planos criados:

```sql
SELECT 
  id,
  title,
  status,
  priority,
  created_at
FROM action_plans
ORDER BY created_at DESC;
```

### Contar planos por status:

```sql
SELECT 
  status,
  COUNT(*) as total
FROM action_plans
GROUP BY status;
```

### Ver planos de um aluno específico:

```sql
SELECT 
  ap.*,
  s.name as student_name
FROM action_plans ap
JOIN students s ON s.id = ap.student_id
WHERE s.name ILIKE '%mariana%';
```

### Deletar todos os planos (reset):

```sql
DELETE FROM action_plans;
```

---

## 🎯 Próximos Passos Após Criar a Tabela

1. ✅ **Tabela Criada** - Execute o SQL no Supabase
2. 🔄 **Recarregue a Página** - Atualize o dashboard
3. 🤖 **Teste o Botão** - Clique em "Gerar com IA"
4. ✨ **Veja a Mágica** - Planos personalizados sendo criados!

---

## ❓ Problemas?

### Erro: "relation action_plans already exists"

**Solução:** A tabela já existe! Apenas recarregue a página.

### Erro: "permission denied"

**Solução:** Execute este comando no SQL Editor:

```sql
ALTER TABLE action_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all" ON action_plans
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

### Erro: "foreign key violation"

**Solução:** Verifique se a tabela `students` existe:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_name = 'students';
```

---

## 📞 Suporte

Se após seguir estes passos o botão ainda não funcionar:

1. Abra o console do navegador (F12)
2. Clique no botão "Gerar com IA"
3. Verifique se há erros no console
4. Copie os erros e me envie

---

**Última Atualização:** 05/02/2026 17:20 BRT
