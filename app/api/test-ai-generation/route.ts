import { createClient } from "@/lib/supabase-server";
import { NextResponse } from "next/server";
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
});

export async function GET() {
  try {
    const supabase = await createClient();

    // Get one high-risk student for testing
    const { data: students } = await supabase
      .from('students')
      .select('id, name, email, course, risk_score, attendance, grades, engagement, financial_status')
      .gte('risk_score', 7)
      .limit(1);

    if (!students || students.length === 0) {
      return NextResponse.json({
        success: false,
        error: "Nenhum aluno de alto risco encontrado para teste",
      });
    }

    const student = students[0];

    const prompt = `Você é um especialista em retenção de alunos e prevenção de evasão escolar. Analise o perfil do aluno abaixo e crie um plano de ação DETALHADO e PERSONALIZADO.

PERFIL DO ALUNO:
- Nome: ${student.name}
- Curso: ${student.course}
- Risk Score: ${student.risk_score.toFixed(1)}/10 (${student.risk_score >= 9 ? '🔴 CRÍTICO' : student.risk_score >= 7 ? '🟠 ALTO' : '🟡 MÉDIO'})
- Frequência: ${student.attendance?.toFixed(1) || 'N/A'}%
- Notas: ${student.grades?.toFixed(1) || 'N/A'}
- Engajamento: ${student.engagement?.toFixed(1) || 'N/A'}%
- Status Financeiro: ${student.financial_status || 'N/A'}

ANÁLISE NECESSÁRIA:
1. Identifique o PRINCIPAL problema (acadêmico, financeiro, engajamento ou pessoal)
2. Determine a URGÊNCIA (baixa, média, alta ou urgente)
3. Crie um TÍTULO claro e objetivo para a ação
4. Escreva uma DESCRIÇÃO detalhada (2-3 frases) explicando a situação e o objetivo da intervenção
5. Liste 3-5 TAREFAS específicas e práticas que devem ser realizadas
6. Estime quantos DIAS são necessários para completar

RESPONDA APENAS EM JSON (sem markdown, sem explicações extras):
{
  "title": "Título da ação (máx 60 caracteres)",
  "description": "Descrição detalhada da situação e objetivo da intervenção",
  "priority": "urgent|high|medium|low",
  "category": "academic|financial|engagement|personal|other",
  "tasks": [
    "Tarefa 1 específica e prática",
    "Tarefa 2 específica e prática",
    "Tarefa 3 específica e prática"
  ],
  "estimated_days": 5
}`;

    console.log('Testing AI generation...');

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Você é um especialista em educação e retenção de alunos. Responda APENAS com JSON válido, sem markdown ou texto adicional.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 1024,
    });

    const response = completion.choices[0]?.message?.content || '';
    
    // Remove markdown code blocks if present
    const jsonString = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const parsed = JSON.parse(jsonString);

    return NextResponse.json({
      success: true,
      student: {
        name: student.name,
        course: student.course,
        risk_score: student.risk_score,
      },
      ai_response: {
        raw: response,
        parsed: parsed,
      },
      test_passed: !!(parsed.title && parsed.description && parsed.priority && parsed.category && parsed.tasks),
    });

  } catch (error: any) {
    console.error('Test AI Generation Error:', error);
    return NextResponse.json({
      success: false,
      error: error.message,
      stack: error.stack,
    }, { status: 500 });
  }
}
