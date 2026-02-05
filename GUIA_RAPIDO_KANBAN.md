# 🚀 Guia Rápido: Kanban Interativo

## ⚡ 3 Passos para Começar

### 1. Acesse o Kanban
```
http://localhost:3000/dashboard/actions
```
Clique na aba **"📋 Kanban"**

### 2. Interaja com os Cards

#### 👆 Clicar = Ver Detalhes
- Clique em qualquer card
- Modal abre com informações completas
- Gere tarefas com IA
- Marque tarefas como concluídas

#### 🖱️ Arrastar = Mudar Status
- Clique e segure um card
- Arraste para outra coluna
- Solte = Status atualizado!

### 3. Gere Planos de Ação

1. **Clique** em um card de aluno
2. **Veja** o modal abrir
3. **Clique** em "🤖 Gerar com IA"
4. **Aguarde** 2-3 segundos
5. **Veja** 4-6 tarefas personalizadas!

---

## 🎯 Ações Principais

### 📋 Ver Detalhes do Aluno
```
Clicar no card → Modal abre
```
**Você verá:**
- Nome e email
- Risk score
- Frequência, notas, engajamento
- Status financeiro
- Plano de ação completo

### 🖱️ Mover entre Status
```
Segurar card → Arrastar → Soltar
```
**Colunas disponíveis:**
1. A Fazer
2. Em Andamento
3. Agendado
4. Concluído

### ✅ Marcar Tarefa Concluída
```
Abrir modal → Clicar checkbox → Tarefa concluída!
```
**Visual:**
- ✓ Verde = Concluída
- ○ Cinza = Pendente

### 🔄 Regenerar Plano
```
Abrir modal → Rolar até o fim → "Regenerar Plano"
```
**IA gera novamente:** Novas tarefas baseadas no perfil atualizado

---

## 💡 Dicas Úteis

### 1. Filtrar por Curso
- Use as abas no topo
- Foque em um curso específico
- Ou veja "Todos" para visão geral

### 2. Acompanhe Progresso
- Número no badge = tarefas pendentes
- Verde no modal = tarefa concluída
- Contador: X/Y tarefas

### 3. Organize seu Trabalho
- **A Fazer** = Novo aluno identificado
- **Em Andamento** = Trabalhando ativamente
- **Agendado** = Reunião marcada
- **Concluído** = Intervenção completa

### 4. Use a IA a seu Favor
- Gera análise personalizada
- Sugere tempo realista
- Define responsáveis
- Prioriza automaticamente

---

## ⚠️ Avisos

### ✅ Funciona:
- Drag & Drop entre colunas
- Clicar para abrir modal
- Gerar tarefas com IA
- Marcar tarefas
- Regenerar plano

### ⏳ Ainda não implementado:
- Salvar permanentemente no banco
  (Os dados são mantidos enquanto a página está aberta)
- Editar tarefas manualmente
- Adicionar novas tarefas

---

## 🎨 Exemplo de Uso Real

### Cenário: Aluno em Risco Alto

1. **Identificar:**
   - Vejo "Maria Silva" com risk 9.2
   - Card está em "A Fazer"

2. **Analisar:**
   - Clico no card
   - Modal mostra: baixa frequência, inadimplente
   - Clico "Gerar com IA"

3. **Planejar:**
   - IA gera 6 tarefas:
     1. Contato telefônico (2h)
     2. Análise do perfil (4h)
     3. Reunião presencial (3h)
     4. Negociação financeira (3h)
     5. Plano de recuperação (6h)
     6. Acompanhamento (8h)
   - Total: 26 horas

4. **Executar:**
   - Fecho o modal
   - Arrasto card para "Em Andamento"
   - Começo a trabalhar

5. **Acompanhar:**
   - Reabro modal após cada tarefa
   - Marco checkbox quando completo
   - Vejo progresso: 3/6 tarefas

6. **Concluir:**
   - Todas tarefas marcadas
   - Arrasto para "Concluído"
   - Próximo aluno!

---

## 📊 Métricas Disponíveis

### Por Coluna:
- Contador de alunos
- Visualização rápida de carga

### Por Aluno:
- Risk score (badge)
- Frequência + Notas
- Número de tarefas
- Tempo total estimado
- Progresso (X/Y)

### Por Curso:
- Total de alunos em risco
- Distribuição por status
- Filtro rápido

---

## 🔥 Atalhos e Truques

### Rápido Acesso:
```
1. Shift + Clique = Abre modal em nova aba (futuro)
2. ESC = Fecha modal
3. Clicar fora = Fecha modal
```

### Organização:
```
- Segunda: Revisar "A Fazer"
- Durante semana: Atualizar "Em Andamento"
- Sexta: Mover para "Concluído"
```

### Priorização:
```
- Risk 9+ = Urgente (trabalhar hoje)
- Risk 7-8 = Alta (esta semana)
- Inadimplente = Prioridade máxima
```

---

## ✅ Checklist Diário

### Início do Dia:
- [ ] Acessar Kanban
- [ ] Revisar coluna "A Fazer"
- [ ] Identificar 2-3 alunos prioritários
- [ ] Gerar planos com IA

### Durante o Dia:
- [ ] Executar tarefas
- [ ] Marcar como concluídas
- [ ] Atualizar status (arrastar)
- [ ] Adicionar novas informações

### Fim do Dia:
- [ ] Mover concluídos para "Concluído"
- [ ] Revisar "Em Andamento"
- [ ] Planejar próximo dia

---

## 🎓 Glossário

| Termo | Significado |
|-------|-------------|
| **Card** | Cartão visual do aluno no kanban |
| **Modal** | Janela que abre ao clicar no card |
| **Drag** | Arrastar o card |
| **Drop** | Soltar o card em nova coluna |
| **Task** | Tarefa dentro do plano de ação |
| **Risk Score** | Pontuação de risco (0-10) |
| **IA** | Inteligência Artificial (Groq LLaMA) |

---

## 🆘 Problemas Comuns

### Card não arrasta?
- Certifique-se de clicar e **segurar**
- Mova pelo menos 8 pixels
- Solte sobre a coluna desejada

### Modal não abre?
- Recarregue a página (Ctrl+R)
- Verifique se está na aba "Kanban"
- Tente outro card

### IA não gera tarefas?
- Aguarde alguns segundos
- Verifique conexão internet
- Veja console do navegador (F12)

### Tarefas desaparecem?
- Os dados são locais (não salvos no banco)
- Recarregar a página = perde dados
- Mantenha a aba aberta

---

## 🎯 Próximos Passos

Após dominar o básico:

1. ✅ Use filtro por curso
2. ✅ Gere planos para múltiplos alunos
3. ✅ Organize por prioridade
4. ✅ Acompanhe progresso diário
5. ✅ Experimente regenerar planos

---

**Última Atualização:** 05/02/2026 18:05 BRT  
**Dúvidas?** Pressione F12 e veja o console  
**Sugestões?** Use o feedback do sistema!
