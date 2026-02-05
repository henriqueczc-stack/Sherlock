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
      .select('*')
      .gte('risk_score', 7)
      .limit(1);

    if (!students || students.length === 0) {
      return NextResponse.json({
        success: false,
        error: "Nenhum aluno de alto risco encontrado para teste",
      });
    }

    const student = students[0];

    const prompt = `Você é um especialista em retenção de alunos e gestão educacional. Analise o perfil do aluno e crie um PLANO DE AÇÃO DETALHADO com tarefas específicas.

PERFIL DO ALUNO:
- Nome: ${student.name}
- Curso: ${student.course}
- Risk Score: ${student.risk_score?.toFixed(1) || 'N/A'}/10
- Frequência: ${student.attendance?.toFixed(1) || 'N/A'}%
- Notas: ${student.grades?.toFixed(1) || 'N/A'}
- Engajamento: ${student.engagement?.toFixed(1) || 'N/A'}%
- Status Financeiro: ${student.financial_status || 'N/A'}

Crie 4-6 tarefas específicas com:
- Título, Descrição, Tempo (horas), Responsável, Área, Ordem

RESPONDA APENAS EM JSON:
{
  "tasks": [
    {
      "title": "Título",
      "description": "Descrição",
      "estimated_hours": 2,
      "responsible": "Cargo",
      "area": "Departamento",
      "order": 1
    }
  ]
}`;

    console.log('Testing AI task generation...');

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Você é um especialista em educação. Responda APENAS com JSON válido.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 2048,
    });

    const response = completion.choices[0]?.message?.content || '';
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
      tasks_count: parsed.tasks?.length || 0,
      test_passed: !!(parsed.tasks && Array.isArray(parsed.tasks) && parsed.tasks.length > 0),
    });

  } catch (error: any) {
    console.error('Test Task Generation Error:', error);
    return NextResponse.json({
      success: false,
      error: error.message,
    }, { status: 500 });
  }
}
