# 🎯 Arquitetura Kanban por Curso - Implementada

## Data: 05/02/2026 17:45 BRT

---

## 🏗️ Visão Geral da Arquitetura

### Conceito
Sistema de **Kanban organizado por Curso**, onde cada **aluno de alto risco** é um **card** que pode ser movido entre colunas de status. Dentro de cada card, a **IA gera automaticamente** uma lista de tarefas com:
- ✅ Tarefas específicas e contextualizadas
- ⏱️ Tempo estimado para cada tarefa
- 👤 Responsável/Área designada
- 📋 Checklist ordenado por prioridade

---

## 📊 Estrutura Visual

```
┌─────────────────────────────────────────────────────────────────┐
│                    KANBAN POR CURSO                             │
├─────────────────────────────────────────────────────────────────┤
│  Filtro: [Todos] [Medicina] [Engenharia] [Direito] ...         │
├─────────────────────────────────────────────────────────────────┤
│  A Fazer  │  Em Andamento  │  Agendado  │  Concluído           │
│    (15)   │       (8)      │    (5)     │     (12)             │
├───────────┼────────────────┼────────────┼──────────────────────┤
│           │                │            │                      │
│ ┌───────┐ │ ┌───────┐      │ ┌───────┐  │ ┌───────┐          │
│ │ CARD  │ │ │ CARD  │      │ │ CARD  │  │ │ CARD  │          │
│ │ Aluno │ │ │ Aluno │      │ │ Aluno │  │ │ Aluno │          │
│ └───────┘ │ └───────┘      │ └───────┘  │ └───────┘          │
│           │                │            │                      │
│ ┌───────┐ │ ┌───────┐      │            │ ┌───────┐          │
│ │ CARD  │ │ │ CARD  │      │            │ │ CARD  │          │
│ │ Aluno │ │ │ Aluno │      │            │ │ Aluno │          │
│ └───────┘ │ └───────┘      │            │ └───────┘          │
└───────────┴────────────────┴────────────┴──────────────────────┘
```

---

## 🎴 Anatomia do Card do Aluno

### Visão Compacta (Inicial)
```
┌──────────────────────────────────────┐
│ 👤 João Silva                 [9.2]  │  <- Nome + Risk Score
│ joao@email.com                       │
│                                      │
│ Freq: 45% • Nota: 5.2                │  <- Métricas Rápidas
│                                      │
│ [🤖 Gerar com IA]                    │  <- Botão Principal
└──────────────────────────────────────┘
```

### Visão Expandida (Após Gerar)
```
┌──────────────────────────────────────┐
│ 👤 João Silva                 [9.2]  │
│ joao@email.com                       │
│                                      │
│ Freq: 45% • Nota: 5.2                │
│                                      │
│ 3/6 tarefas                ~23h      │  <- Progresso
│                                      │
│ [▼ Ver Tarefas (6)]                  │  <- Expandir/Colapsar
│                                      │
│ ┌────────────────────────────────┐   │
│ │ ✓ 1. Contato com o Aluno       │   │
│ │   ⏱️ 2h • 👤 Coordenador       │   │
│ │   📂 Coordenação Pedagógica    │   │
│ ├────────────────────────────────┤   │
│ │ ○ 2. Análise do Perfil         │   │
│ │   ⏱️ 4h • 👤 Orientador        │   │
│ │   📂 Departamento de Ensino    │   │
│ ├────────────────────────────────┤   │
│ │ ○ 3. Plano de Recuperação      │   │
│ │   ⏱️ 6h • 👤 Orientador        │   │
│ │   📂 Departamento de Ensino    │   │
│ └────────────────────────────────┘   │
└──────────────────────────────────────┘
```

---

## 🤖 Geração Inteligente de Tarefas com IA

### Como Funciona

1. **Usuário clica**: "🤖 Gerar com IA" no card do aluno
2. **Sistema coleta**: Perfil completo do aluno do Supabase
3. **IA analisa**: Risk score, frequência, notas, engajamento, status financeiro
4. **IA gera**: 4-6 tarefas personalizadas e contextualizadas
5. **Sistema exibe**: Tarefas ordenadas com tempo e responsáveis

### Exemplo Real de Geração

**Entrada:**
```json
{
  "name": "Mariana Gomes",
  "course": "Engenharia Civil",
  "risk_score": 9.8,
  "attendance": 45,
  "grades": 5.2,
  "engagement": 20,
  "financial_status": "Inadimplente"
}
```

**Saída da IA:**
```json
{
  "tasks": [
    {
      "title": "Análise do Perfil do Aluno",
      "description": "Realizar análise detalhada para entender causas...",
      "estimated_hours": 4,
      "responsible": "Orientador Acadêmico",
      "area": "Departamento de Ensino",
      "order": 1
    },
    {
      "title": "Contato com o Aluno",
      "description": "Entrar em contato para discutir desempenho...",
      "estimated_hours": 2,
      "responsible": "Orientador Acadêmico",
      "area": "Departamento de Ensino",
      "order": 2
    },
    {
      "title": "Desenvolvimento de Plano de Recuperação",
      "description": "Desenvolver plano personalizado com metas...",
      "estimated_hours": 6,
      "responsible": "Orientador Acadêmico",
      "area": "Departamento de Ensino",
      "order": 3
    },
    {
      "title": "Apoio Financeiro",
      "description": "Verificar possibilidade de apoio financeiro...",
      "estimated_hours": 3,
      "responsible": "Departamento Financeiro",
      "area": "Departamento Financeiro",
      "order": 4
    },
    {
      "title": "Acompanhamento e Avaliação",
      "description": "Realizar acompanhamento regular do progresso...",
      "estimated_hours": 8,
      "responsible": "Orientador Acadêmico",
      "area": "Departamento de Ensino",
      "order": 5
    },
    {
      "title": "Revisão do Plano de Estudos",
      "description": "Revisar e adaptar plano às necessidades...",
      "estimated_hours": 5,
      "responsible": "Orientador Acadêmico",
      "area": "Departamento de Ensino",
      "order": 6
    }
  ]
}
```

**Total:** 6 tarefas, 28 horas estimadas

---

## 🎯 Fluxo de Trabalho

### 1. Seleção de Curso
```
Usuário → Seleciona Curso → Visualiza alunos daquele curso → Foca em alto risco
```

### 2. Geração de Tarefas
```
Card do Aluno → Clicar "Gerar com IA" → IA analisa perfil → Gera 4-6 tarefas → Exibe no card
```

### 3. Visualização de Tarefas
```
Card Expandido → Ver todas as tarefas → Tempo total → Responsáveis → Áreas
```

### 4. Movimentação no Kanban
```
Arrastar card → Mudar status → A Fazer → Em Andamento → Agendado → Concluído
```

### 5. Acompanhamento
```
Ver progresso → X/Y tarefas concluídas → Tempo estimado total → Status atualizado
```

---

## 📁 Arquivos Criados/Modificados

### Novos Componentes:

1. ✅ `/components/KanbanByCourse.tsx` (310 linhas)
   - Visualização Kanban completa
   - Filtro por curso
   - Cards de alunos
   - Expansão/colapso de tarefas
   - Integração com IA

### Novas APIs:

2. ✅ `/app/api/action-plans/generate-tasks/route.ts`
   - Endpoint: `POST /api/action-plans/generate-tasks`
   - Recebe: `student_id`
   - Retorna: Lista de tarefas geradas pela IA
   - Modelo: LLaMA 3.3 70B

3. ✅ `/app/api/test-generate-tasks/route.ts`
   - Endpoint de teste: `GET /api/test-generate-tasks`
   - Testa geração com aluno real
   - Valida formato de resposta

### Componentes Modificados:

4. ✅ `/components/ActionPlansClient.tsx`
   - Adicionada aba "Kanban"
   - Integração do KanbanByCourse
   - Filtros condicionais por visualização

---

## 🎨 Detalhes de Design

### Cores das Colunas

| Status | Cor | Classe |
|--------|-----|--------|
| A Fazer | Cinza | `bg-gray-500` |
| Em Andamento | Azul | `bg-blue-500` |
| Agendado | Roxo | `bg-purple-500` |
| Concluído | Verde | `bg-green-500` |

### Badges

- **Risk Score**: Badge vermelho (destructive)
- **Área/Departamento**: Badge outline
- **Tarefas Concluídas**: CheckCircle2 verde
- **Tarefas Pendentes**: Circle cinza

### Animações

- **Entrada de Cards**: Fade in + Slide up
- **Expansão**: Height animation + Opacity
- **Hover**: Shadow lift
- **Geração**: Loading spinner

---

## 📊 Áreas/Departamentos Padrão

A IA pode sugerir tarefas para as seguintes áreas:

1. **Coordenação Pedagógica**
   - Análise de casos
   - Planejamento de intervenções
   - Acompanhamento geral

2. **Departamento de Ensino**
   - Tutoria acadêmica
   - Planos de recuperação
   - Revisão de estudos

3. **Setor Financeiro**
   - Negociação de débitos
   - Bolsas e descontos
   - Parcelamentos

4. **Psicopedagogia**
   - Suporte emocional
   - Avaliação psicopedagógica
   - Orientação

5. **Tutoria Acadêmica**
   - Monitoria específica
   - Reforço de conteúdo
   - Preparação para provas

6. **Secretaria**
   - Documentação
   - Processos administrativos
   - Comunicações oficiais

7. **Suporte ao Aluno**
   - Atendimento geral
   - Encaminhamentos
   - Informações

---

## ⚙️ Configuração Técnica

### Modelo de IA
```typescript
model: 'llama-3.3-70b-versatile'
temperature: 0.7
max_tokens: 2048
```

### Prompt da IA
- ✅ Contexto educacional especializado
- ✅ Análise de múltiplos indicadores
- ✅ Geração estruturada (JSON)
- ✅ 4-6 tarefas por aluno
- ✅ Estimativa de tempo realista
- ✅ Responsáveis específicos

### Validação de Dados
```typescript
- Valida estrutura JSON
- Verifica campos obrigatórios
- Adiciona IDs únicos
- Define status inicial (completed: false)
- Ordena por prioridade
```

---

## 🧪 Como Testar

### 1. Acessar Kanban
```
http://localhost:3000/dashboard/actions
```

### 2. Selecionar Visualização
Clicar na aba **"📋 Kanban"**

### 3. Filtrar por Curso
Selecionar um curso específico ou "Todos"

### 4. Gerar Tarefas
1. Localizar um card de aluno
2. Clicar em **"🤖 Gerar com IA"**
3. Aguardar 2-3 segundos
4. Ver tarefas geradas

### 5. Visualizar Tarefas
1. Clicar em **"Ver Tarefas (X)"**
2. Ver lista expandida
3. Verificar tempo estimado
4. Ver responsáveis

### 6. Testar API Diretamente
```bash
# Testar geração
curl http://localhost:3000/api/test-generate-tasks | jq .

# Deve retornar:
# - success: true
# - tasks_count: 4-6
# - test_passed: true
```

---

## 📈 Métricas e Estatísticas

### Por Curso
- Total de alunos de alto risco
- Distribuição por status (A Fazer, Em Andamento, etc.)
- Tarefas totais geradas
- Tempo total estimado

### Por Aluno
- Número de tarefas: 4-6
- Tempo total: Soma de `estimated_hours`
- Progresso: X/Y tarefas concluídas
- Áreas envolvidas: Lista de departamentos

### Exemplo de Métricas
```
Curso: Medicina
├── Alunos em risco: 15
├── A Fazer: 8
├── Em Andamento: 4
├── Agendado: 2
├── Concluído: 1
└── Tempo total estimado: ~320h
```

---

## 🚀 Próximas Melhorias (Futuras)

### Fase 2:
1. **Drag & Drop**: Arrastar cards entre colunas
2. **Edição de Tarefas**: Marcar como concluída, editar tempo
3. **Atribuição Manual**: Atribuir responsável diferente
4. **Comentários**: Adicionar notas em cada tarefa
5. **Histórico**: Ver histórico de movimentações

### Fase 3:
6. **Notificações**: Alertar responsáveis sobre novas tarefas
7. **Relatórios**: Exportar relatório de tarefas por área
8. **Integração**: Sincronizar com calendário/CRM
9. **Dashboard de Áreas**: Visão por departamento
10. **Gamificação**: Pontos por tarefas concluídas

---

## ✅ Status Atual

| Componente | Status | Funcionalidade |
|------------|--------|----------------|
| Kanban Visual | ✅ | Operacional |
| Filtro por Curso | ✅ | Operacional |
| Cards de Alunos | ✅ | Operacional |
| Geração com IA | ✅ | Operacional |
| Lista de Tarefas | ✅ | Operacional |
| Tempo Estimado | ✅ | Operacional |
| Responsáveis | ✅ | Operacional |
| Áreas/Departamentos | ✅ | Operacional |
| Expansão/Colapso | ✅ | Operacional |
| Animações | ✅ | Operacional |

---

## 🎯 Casos de Uso Reais

### Caso 1: Aluno com Múltiplos Problemas

**Perfil:** Risk 9.8, Baixa frequência, Notas baixas, Inadimplente

**IA Gera:**
1. Análise do Perfil (4h) - Orientador
2. Contato Inicial (2h) - Coordenação
3. Plano de Recuperação (6h) - Ensino
4. Apoio Financeiro (3h) - Financeiro
5. Acompanhamento (8h) - Orientador
6. Revisão de Estudos (5h) - Tutoria

**Total:** 28 horas, 3 áreas envolvidas

### Caso 2: Aluno com Risco Acadêmico

**Perfil:** Risk 7.5, Frequência OK, Notas baixas, Regular

**IA Gera:**
1. Diagnóstico de Dificuldades (3h) - Orientador
2. Tutoria Específica (6h) - Tutoria
3. Plano de Estudos (4h) - Ensino
4. Monitoramento Semanal (4h) - Coordenação

**Total:** 17 horas, 2 áreas envolvidas

---

**Desenvolvido em:** 05/02/2026  
**Última Atualização:** 17:45 BRT  
**Status:** ✅ **IMPLEMENTADO E TESTADO**
