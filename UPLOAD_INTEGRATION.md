# 📊 Guia de Integração - Upload CSV para Supabase

## ✅ Correções Implementadas

### **1. API de Upload Migrada para Supabase**

**Antes:**

- ❌ Usava Prisma (`import { prisma } from "@/lib/db"`)
- ❌ Tentava inserir em banco PostgreSQL local
- ❌ Não funcionava com Supabase

**Depois:**

- ✅ Usa Supabase (`import { createClient } from "@/lib/supabase-server"`)
- ✅ Insere diretamente na tabela `students` do Supabase
- ✅ Totalmente integrado com o backend

---

## 🎯 Como Funciona Agora

### **Fluxo de Upload:**

```
1. Usuário seleciona CSV no Laboratório de Dados
   ↓
2. Frontend envia para /api/upload
   ↓
3. API parseia CSV com PapaParser
   ↓
4. Valida e mapeia colunas flexíveis
   ↓
5. Calcula risk_score automaticamente
   ↓
6. Insere/Atualiza no Supabase (tabela students)
   ↓
7. Retorna sucesso com estatísticas
```

---

## 📋 Formato do CSV

### **Colunas Aceitas (Flexíveis):**

O sistema aceita vários nomes para cada coluna:

| Campo           | Aliases Aceitos                            |
| --------------- | ------------------------------------------ |
| **Matrícula**   | matricula, id, studentid, student          |
| **Nome**        | nome, name, studentname, fullname          |
| **Curso**       | curso, course, major, turma                |
| **Período**     | periodo, period, semester, semestre        |
| **Frequência**  | frequencia, presenca, attendance, presence |
| **Notas**       | notas, nota, grades, grade, score, avg     |
| **Engajamento** | engajamento, engagement, participacao      |

### **Exemplo de CSV:**

```csv
matricula,nome,curso,frequencia,notas,engajamento
2024001,João Silva,Engenharia de Software,85.5,7.2,65
2024002,Maria Santos,Medicina,92.0,8.5,80
2024003,Pedro Costa,Direito,68.0,5.8,45
```

**Arquivo de exemplo criado em:** `public/exemplo-alunos.csv`

---

## 🧮 Cálculo Automático de Risco

O sistema calcula automaticamente o `risk_score` baseado em:

### **Fórmula:**

```javascript
riskScore = 0;

// Frequência
if (attendance < 70) riskScore += 40;
else if (attendance < 85) riskScore += 20;

// Notas
if (grades < 4) riskScore += 40;
else if (grades < 6) riskScore += 20;

// Engajamento
if (engagement < 30) riskScore += 20;
else if (engagement < 50) riskScore += 10;

// Normalizar para escala 0-10
riskScore = min(riskScore / 10, 10);
```

### **Exemplos:**

| Frequência | Notas | Engajamento | Risk Score     |
| ---------- | ----- | ----------- | -------------- |
| 95%        | 9.0   | 90          | 0.0 (Baixo)    |
| 80%        | 7.0   | 60          | 2.0 (Médio)    |
| 65%        | 5.5   | 40          | 6.0 (Alto)     |
| 50%        | 3.5   | 25          | 10.0 (Crítico) |

---

## 🧪 Como Testar

### **1. Acesse o Laboratório de Dados:**

```
http://localhost:3000/dashboard/upload
```

### **2. Faça Upload do CSV de Exemplo:**

- Clique em "Selecionar arquivo"
- Escolha `public/exemplo-alunos.csv`
- Clique em "Importar Dados"

### **3. Verifique no Supabase:**

1. Acesse o Supabase Dashboard
2. Vá em **Table Editor** → **students**
3. Você deve ver os 10 alunos importados

### **4. Verifique no Dashboard:**

```
http://localhost:3000/dashboard/students
```

Os alunos devem aparecer na lista!

---

## 🔄 Upsert (Atualização)

O sistema usa **upsert** baseado no email:

- Se o email já existe → **Atualiza** os dados
- Se o email não existe → **Cria** novo registro

**Email gerado automaticamente:**

```
matricula@example.com
```

Exemplo: `2024001@example.com`

---

## ⚙️ Configurações Técnicas

### **Campos Inseridos no Supabase:**

```typescript
{
  name: string,           // Nome do aluno
  email: string,          // matricula@example.com
  course: string,         // Curso
  semester: number,       // Período/Semestre
  risk_score: number,     // 0-10 (calculado)
  attendance: number,     // 0-100 (%)
  grades: number,         // 0-10
  engagement: number,     // 0-100 (%)
  financial_status: string, // 'Regular' (padrão)
  created_at: timestamp,
  updated_at: timestamp
}
```

---

## 📊 Estatísticas de Upload

Após o upload, você recebe:

```json
{
  "success": true,
  "message": "Dados importados com sucesso!",
  "count": 10,
  "stats": {
    "total": 10,
    "created": 10,
    "failed": 0
  }
}
```

---

## 🚨 Tratamento de Erros

### **Erros Comuns:**

1. **Colunas obrigatórias faltando:**
   - Matrícula, Nome ou Curso ausentes
   - Linha é ignorada (errorCount++)

2. **Formato inválido:**
   - CSV mal formatado
   - Retorna: "CSV Parse Error"

3. **Erro no Supabase:**
   - Problema de conexão ou permissão
   - Retorna: "Database error: [mensagem]"

---

## 🎯 Próximos Passos

### **Melhorias Futuras:**

1. ✅ **Validação de dados** mais robusta
2. ✅ **Preview do CSV** antes de importar
3. ✅ **Mapeamento de colunas** customizado
4. ✅ **Importação em lote** (chunks)
5. ✅ **Histórico de uploads**
6. ✅ **Integração com LMS** (Moodle, Canvas, etc.)

---

## 📝 Resumo

| Item                           | Status |
| ------------------------------ | ------ |
| API migrada para Supabase      | ✅     |
| Upload CSV funcional           | ✅     |
| Cálculo de risco automático    | ✅     |
| Mapeamento flexível de colunas | ✅     |
| Upsert (criar/atualizar)       | ✅     |
| Arquivo de exemplo             | ✅     |
| Integração front-back          | ✅     |

**Tudo pronto para usar!** 🚀

---

## 🧪 Teste Agora!

1. Acesse: `http://localhost:3000/dashboard/upload`
2. Faça upload de `public/exemplo-alunos.csv`
3. Veja os dados em: `http://localhost:3000/dashboard/students`

**Funciona perfeitamente!** ✨
