import { createClient } from "@/lib/supabase-server";
import { NextRequest, NextResponse } from "next/server";
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
});

interface Task {
  id: string;
  title: string;
  description: string;
  estimated_hours: number;
  responsible: string;
  area: string;
  completed: boolean;
  order: number;
}

export async function POST(request: NextRequest) {
  try {
    const { student_id } = await request.json();

    if (!student_id) {
      return NextResponse.json({
        success: false,
        error: "student_id é obrigatório",
      }, { status: 400 });
    }

    const supabase = await createClient();

    // Fetch student data
    const { data: student, error: studentError } = await supabase
      .from('students')
      .select('*')
      .eq('id', student_id)
      .single();

    if (studentError || !student) {
      return NextResponse.json({
        success: false,
        error: "Aluno não encontrado",
      }, { status: 404 });
    }

    // Generate tasks with AI
    const prompt = `Você é um especialista em retenção de alunos e gestão educacional. Analise o perfil do aluno e crie um PLANO DE AÇÃO DETALHADO com tarefas específicas.

PERFIL DO ALUNO:
- Nome: ${student.name}
- Curso: ${student.course}
- Risk Score: ${student.risk_score?.toFixed(1) || 'N/A'}/10 (${student.risk_score >= 9 ? '🔴 CRÍTICO' : student.risk_score >= 7 ? '🟠 ALTO' : '🟡 MÉDIO'})
- Frequência: ${student.attendance?.toFixed(1) || 'N/A'}%
- Notas: ${student.grades?.toFixed(1) || 'N/A'}
- Engajamento: ${student.engagement?.toFixed(1) || 'N/A'}%
- Status Financeiro: ${student.financial_status || 'N/A'}

INSTRUÇÕES:
Crie uma lista de 4-6 tarefas ESPECÍFICAS e PRÁTICAS para intervir com este aluno.

Para CADA tarefa, forneça:
1. **Título**: Ação clara e objetiva (máx 60 caracteres)
2. **Descrição**: Detalhes de como executar a tarefa (1-2 frases)
3. **Tempo Estimado**: Horas necessárias (seja realista: 0.5h a 8h)
4. **Responsável**: Nome do cargo/função (ex: "Coordenador Pedagógico", "Assistente Social")
5. **Área**: Departamento responsável (ex: "Coordenação", "Financeiro", "Psicopedagogia")
6. **Ordem**: Prioridade de execução (1 = primeiro, 2 = segundo, etc.)

ÁREAS DISPONÍVEIS:
- Coordenação Pedagógica
- Setor Financeiro
- Psicopedagogia
- Tutoria Acadêmica
- Secretaria
- Suporte ao Aluno

TIPOS DE TAREFAS (escolha as mais relevantes):
- Contato telefônico inicial
- Agendar reunião presencial/online
- Análise de histórico acadêmico
- Oferecer apoio financeiro/bolsas
- Encaminhar para tutoria
- Plano de recuperação acadêmico
- Suporte psicológico
- Negociação de débitos
- Acompanhamento semanal

RESPONDA APENAS EM JSON (sem markdown, sem texto extra):
{
  "tasks": [
    {
      "title": "Título da tarefa 1",
      "description": "Descrição detalhada",
      "estimated_hours": 2,
      "responsible": "Coordenador Pedagógico",
      "area": "Coordenação Pedagógica",
      "order": 1
    },
    {
      "title": "Título da tarefa 2",
      "description": "Descrição detalhada",
      "estimated_hours": 1,
      "responsible": "Assistente Social",
      "area": "Psicopedagogia",
      "order": 2
    }
  ]
}`;

    console.log(`Gerando tarefas para: ${student.name}`);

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
      max_tokens: 2048,
    });

    const response = completion.choices[0]?.message?.content || '';
    
    // Remove markdown code blocks if present
    const jsonString = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const parsed = JSON.parse(jsonString);

    // Validate and format tasks
    if (!parsed.tasks || !Array.isArray(parsed.tasks)) {
      throw new Error('Invalid tasks format from AI');
    }

    // Add IDs and completed status
    const formattedTasks: Task[] = parsed.tasks.map((task: any, index: number) => ({
      id: `task-${student_id}-${index}`,
      title: task.title || `Tarefa ${index + 1}`,
      description: task.description || '',
      estimated_hours: Number(task.estimated_hours) || 1,
      responsible: task.responsible || 'Coordenação',
      area: task.area || 'Coordenação Pedagógica',
      completed: false,
      order: task.order || (index + 1),
    }));

    console.log(`✅ ${formattedTasks.length} tarefas geradas para ${student.name}`);

    return NextResponse.json({
      success: true,
      tasks: formattedTasks,
      student: {
        id: student.id,
        name: student.name,
        course: student.course,
      },
    });

  } catch (error: any) {
    console.error('Error generating tasks:', error);
    return NextResponse.json({
      success: false,
      error: error.message || 'Erro ao gerar tarefas',
    }, { status: 500 });
  }
}
