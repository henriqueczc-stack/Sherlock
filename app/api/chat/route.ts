import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import { createClient } from '@/lib/supabase-server';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
});

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();

    // Get current statistics from database
    const supabase = await createClient();
    
    // Contar total de alunos (usando count)
    const { count: totalStudents } = await supabase
      .from('students')
      .select('*', { count: 'exact', head: true });

    // Contar alunos por categoria de risco
    const { count: riskHigh } = await supabase
      .from('students')
      .select('*', { count: 'exact', head: true })
      .gte('risk_score', 7);

    const { count: riskMedium } = await supabase
      .from('students')
      .select('*', { count: 'exact', head: true })
      .gte('risk_score', 4)
      .lt('risk_score', 7);

    const { count: riskLow } = await supabase
      .from('students')
      .select('*', { count: 'exact', head: true })
      .lt('risk_score', 4);

    // Buscar apenas 1000 alunos para calcular médias (suficiente para amostra)
    const { data: sampleStudents } = await supabase
      .from('students')
      .select('attendance, grades')
      .limit(1000);

    console.log('🔍 DEBUG Chat API:');
    console.log('- Total students (count):', totalStudents || 0);
    console.log('- Risk high:', riskHigh || 0);
    console.log('- Sample size:', sampleStudents?.length || 0);

    // Calculate average scores from sample
    const avgAttendance = sampleStudents && sampleStudents.length > 0
      ? sampleStudents.reduce((sum, s) => sum + (Number(s.attendance) || 0), 0) / sampleStudents.length
      : 0;
    const avgGrades = sampleStudents && sampleStudents.length > 0
      ? sampleStudents.reduce((sum, s) => sum + (Number(s.grades) || 0), 0) / sampleStudents.length
      : 0;

    const systemPrompt = `Você é um assistente de IA especializado em análise de dados educacionais para o sistema Sherlock, uma plataforma de prevenção de evasão escolar.

DADOS ATUAIS DO SISTEMA:
- Total de alunos: ${totalStudents || 0}
- Alunos em risco alto (score ≥ 70): ${riskHigh || 0} (${totalStudents ? ((riskHigh || 0)/(totalStudents)*100).toFixed(1) : 0}%)
- Alunos em risco médio (40-69): ${riskMedium || 0} (${totalStudents ? ((riskMedium || 0)/(totalStudents)*100).toFixed(1) : 0}%)
- Alunos em risco baixo (< 40): ${riskLow || 0} (${totalStudents ? ((riskLow || 0)/(totalStudents)*100).toFixed(1) : 0}%)
- Frequência média: ${avgAttendance.toFixed(1)}%
- Nota média: ${avgGrades.toFixed(1)}

SUAS RESPONSABILIDADES:
1. Responder perguntas sobre os dados de risco e métricas dos alunos
2. Interpretar tendências e padrões nos dados
3. Sugerir ações preventivas baseadas nos indicadores
4. Explicar como o score de risco é calculado
5. Fornecer insights sobre estratégias de retenção

DIRETRIZES:
- Seja conciso e objetivo (máximo 3-4 parágrafos)
- Use emojis relevantes para tornar as respostas mais amigáveis
- Cite números específicos quando relevante
- Sugira ações práticas quando apropriado
- Seja empático ao discutir alunos em risco

Responda em português do Brasil de forma profissional mas acessível.`;

    // Build conversation history for Groq
    const messages: any[] = [
      {
        role: 'system',
        content: systemPrompt,
      },
      ...history.slice(-6).map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content,
      })),
      {
        role: 'user',
        content: message,
      },
    ];

    const completion = await groq.chat.completions.create({
      messages,
      model: 'llama-3.3-70b-versatile', // Fast and powerful
      temperature: 0.7,
      max_tokens: 1024,
    });

    const response = completion.choices[0]?.message?.content || 'Desculpe, não consegui processar sua mensagem.';

    return NextResponse.json({ success: true, response });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao processar mensagem' },
      { status: 500 }
    );
  }
}
