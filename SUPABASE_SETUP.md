# 🗄️ Configuração do Supabase Backend

Este guia explica como configurar o Supabase como backend do Sherlock.

## 📋 Pré-requisitos

1. Conta no [Supabase](https://supabase.com)
2. Node.js instalado
3. Projeto Next.js configurado

## 🚀 Passo a Passo

### 1. Criar Projeto no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Clique em "New Project"
3. Preencha:
   - **Nome do Projeto**: sherlock-antidrop
   - **Database Password**: (escolha uma senha forte)
   - **Region**: South America (São Paulo)
4. Aguarde a criação do projeto (~2 minutos)

### 2. Obter Credenciais

No dashboard do Supabase:

1. Vá em **Settings** → **API**
2. Copie as seguintes informações:
   - **Project URL**: `https://ccixagdtovvyitikewhw.supabase.co
   - **anon/public key**: sb_publishable_ijLiTN1-yF5z1Y_h4ESllw__rTjray2
   - **service_role key**: sb_secret_3a665ei2LO2uNZr5gdRJFQ_jwwTcx6S

3. Vá em **Settings** → **Database**
4. Copie as **Connection Strings**:
   - **Connection pooling** ="postgresql://postgres.[REF]:[PASSWORD]@aws-0-sa-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
   - **Direct connection** ="postgresql://postgres.[REF]:[PASSWORD]@aws-0-sa-east-1.pooler.supabase.com:5432/postgres"

### 3. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```bash
# ========================================
# SUPABASE DATABASE CONFIGURATION
# ========================================

# Connection pooling URL (copie do Supabase)
DATABASE_URL="postgresql://postgres.[REF]:[PASSWORD]@aws-0-sa-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Direct connection URL (copie do Supabase)
DIRECT_URL="postgresql://postgres.[REF]:[PASSWORD]@aws-0-sa-east-1.pooler.supabase.com:5432/postgres"

# ========================================
# SUPABASE API CONFIGURATION
# ========================================

# Project URL (copie do Supabase)
NEXT_PUBLIC_SUPABASE_URL="https://your-project-id.supabase.co"

# Anon key (copie do Supabase)
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# Service role key (copie do Supabase)
SUPABASE_SERVICE_ROLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# ========================================
# AI CHAT CONFIGURATION
# ========================================

GROQ_API_KEY="your_groq_api_key_here"
```

### 4. Estrutura de Tabelas

Execute os seguintes comandos SQL no **SQL Editor** do Supabase:

#### Tabela: `students`

```sql
CREATE TABLE students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  course TEXT NOT NULL,
  semester INTEGER NOT NULL,
  risk_score DECIMAL(3,1) NOT NULL,
  attendance DECIMAL(5,2),
  grades DECIMAL(5,2),
  engagement DECIMAL(5,2),
  financial_status TEXT,
  last_interaction TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Index para queries rápidas
CREATE INDEX idx_students_risk ON students(risk_score DESC);
CREATE INDEX idx_students_course ON students(course);
CREATE INDEX idx_students_email ON students(email);
```

#### Tabela: `actions`

```sql
CREATE TABLE actions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'todo',
  priority TEXT NOT NULL DEFAULT 'medium',
  assigned_to TEXT,
  due_date TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Index para queries rápidas
CREATE INDEX idx_actions_student ON actions(student_id);
CREATE INDEX idx_actions_status ON actions(status);
CREATE INDEX idx_actions_due_date ON actions(due_date);
```

#### Tabela: `interventions`

```sql
CREATE TABLE interventions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  group_name TEXT NOT NULL,
  responsible TEXT NOT NULL,
  target_students INTEGER NOT NULL,
  attended_students INTEGER DEFAULT 0,
  total_cost DECIMAL(10,2) NOT NULL,
  realized_cost DECIMAL(10,2) DEFAULT 0,
  financial_impact DECIMAL(10,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'planning',
  priority TEXT NOT NULL DEFAULT 'medium',
  flag TEXT NOT NULL DEFAULT 'green',
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  progress INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Index para queries rápidas
CREATE INDEX idx_interventions_status ON interventions(status);
CREATE INDEX idx_interventions_flag ON interventions(flag);
```

#### Tabela: `funnel_data`

```sql
CREATE TABLE funnel_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  intervention_id UUID REFERENCES interventions(id) ON DELETE CASCADE,
  identified INTEGER DEFAULT 0,
  contacted INTEGER DEFAULT 0,
  in_service INTEGER DEFAULT 0,
  retained INTEGER DEFAULT 0,
  completed INTEGER DEFAULT 0,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Index para queries rápidas
CREATE INDEX idx_funnel_intervention ON funnel_data(intervention_id);
```

### 5. Habilitar Row Level Security (RLS)

```sql
-- Habilitar RLS nas tabelas
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE actions ENABLE ROW LEVEL SECURITY;
ALTER TABLE interventions ENABLE ROW LEVEL SECURITY;
ALTER TABLE funnel_data ENABLE ROW LEVEL SECURITY;

-- Políticas de acesso (permitir tudo para usuários autenticados)
CREATE POLICY "Allow all for authenticated users" ON students
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON actions
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON interventions
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON funnel_data
  FOR ALL USING (auth.role() = 'authenticated');
```

### 6. Testar Conexão

Execute o seguinte comando para testar a conexão:

```bash
npm run dev
```

Verifique no console se não há erros de conexão.

## 📁 Estrutura de Arquivos Criada

```
lib/
├── supabase.ts          # Cliente Supabase (browser)
└── supabase-server.ts   # Cliente Supabase (server)
```

## 🔧 Uso nos Componentes

### Client-side (componentes com "use client")

```typescript
import { supabase } from '@/lib/supabase'

// Buscar dados
const { data, error } = await supabase
  .from('students')
  .select('*')
  .order('risk_score', { ascending: false })

// Inserir dados
const { data, error } = await supabase
  .from('students')
  .insert({ name: 'João', email: 'joao@example.com', ... })
```

### Server-side (Server Components, API Routes)

```typescript
import { createClient } from "@/lib/supabase-server";

// Buscar dados
const supabase = createClient();
const { data, error } = await supabase.from("students").select("*");
```

## 🔐 Autenticação (Próximo Passo)

Para implementar autenticação:

1. Habilite **Email Auth** em **Authentication** → **Providers**
2. Configure **Site URL** e **Redirect URLs**
3. Implemente login/signup com Supabase Auth

## 📚 Recursos

- [Documentação Supabase](https://supabase.com/docs)
- [Supabase + Next.js](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- [SQL Editor](https://supabase.com/docs/guides/database/overview)

## ✅ Checklist

- [ ] Projeto criado no Supabase
- [ ] Credenciais copiadas
- [ ] `.env.local` configurado
- [ ] Tabelas criadas
- [ ] RLS habilitado
- [ ] Conexão testada
- [ ] Pronto para integrar!

---

**Próximos Passos:**

1. Migrar dados mock para Supabase
2. Atualizar APIs para usar Supabase
3. Implementar autenticação
4. Deploy em produção
