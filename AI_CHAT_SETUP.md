# 🤖 Configuração do Chat com IA

O Sherlock usa **Groq** para o chat com IA - é extremamente rápido!

## Como obter sua chave da API Groq:

1. Acesse: https://console.groq.com/
2. Crie uma conta gratuita
3. Vá em "API Keys"
4. Clique em "Create API Key"
5. Copie a chave gerada

## Configuração:

1. Crie um arquivo `.env.local` na raiz do projeto
2. Adicione sua chave:

```bash
GROQ_API_KEY="sua_chave_aqui"
```

3. Reinicie o servidor de desenvolvimento:

```bash
npm run dev
```

## Pronto! 🎉

O botão de chat flutuante aparecerá no canto inferior direito de todas as páginas do dashboard.

### Recursos do Chat:

- ✅ Responde perguntas sobre os dados dos alunos
- ✅ Interpreta métricas e tendências
- ✅ Sugere ações preventivas
- ✅ Explica cálculos de risco
- ✅ Acessa dados em tempo real do banco
- ✅ Respostas ultra-rápidas com Llama 3.3 70B
