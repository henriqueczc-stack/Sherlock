import { createClient } from "@/lib/supabase-server";
import { NextResponse } from "next/server";
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
});

interface StudentProfile {
  id: string;
  name: string;
  email: string;
  course: string;
  risk_score: number;
  attendance: number | null;
  grades: number | null;
  engagement: number | null;
  financial_status: string | null;
}

interface GeneratedActionPlan {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'academic' | 'financial' | 'engagement' | 'personal' | 'other';
  tasks: string[];
  estimated_days: number;
}

async function generateActionPlanWithAI(student: StudentProfile): Promise<GeneratedActionPlan> {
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

  try {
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
    
    return {
      title: parsed.title || `Intervenção - ${student.name}`,
      description: parsed.description || `Aluno com risco ${student.risk_score.toFixed(1)}. Intervenção necessária.`,
      priority: parsed.priority || 'medium',
      category: parsed.category || 'academic',
      tasks: parsed.tasks || [],
      estimated_days: parsed.estimated_days || 5,
    };
  } catch (error) {
    console.error('Error generating action plan with AI:', error);
    
    // Fallback to rule-based generation
    return generateFallbackPlan(student);
  }
}

function generateFallbackPlan(student: StudentProfile): GeneratedActionPlan {
  const priority = student.risk_score >= 9 ? 'urgent' : 
                  student.risk_score >= 8 ? 'high' : 'medium';

  if (student.financial_status === 'Inadimplente') {
    return {
      title: `Contato urgente - Inadimplência - ${student.name}`,
      description: `Aluno inadimplente com risco ${student.risk_score.toFixed(1)}. Contatar imediatamente para negociação e evitar cancelamento.`,
      priority: 'urgent',
      category: 'financial',
      tasks: [
        'Ligar para o aluno e entender a situação financeira',
        'Apresentar opções de renegociação e parcelamento',
        'Informar sobre bolsas e descontos disponíveis',
      ],
      estimated_days: 2,
    };
  } else if ((student.attendance || 0) < 70) {
    return {
      title: `Baixa frequência - ${student.name}`,
      description: `Aluno com frequência de ${student.attendance?.toFixed(0)}% e risco ${student.risk_score.toFixed(1)}. Agendar reunião urgente para entender motivos das faltas.`,
      priority,
      category: 'academic',
      tasks: [
        'Agendar reunião com o aluno',
        'Investigar motivos das ausências',
        'Oferecer apoio e recursos necessários',
      ],
      estimated_days: 3,
    };
  } else if ((student.grades || 0) < 6) {
    return {
      title: `Baixo rendimento - ${student.name}`,
      description: `Aluno com média ${student.grades?.toFixed(1)} e risco ${student.risk_score.toFixed(1)}. Oferecer apoio pedagógico imediato.`,
      priority,
      category: 'academic',
      tasks: [
        'Encaminhar para tutoria ou monitoria',
        'Revisar dificuldades específicas',
        'Acompanhar evolução das notas',
      ],
      estimated_days: 5,
    };
  } else {
    return {
      title: `Intervenção preventiva - ${student.name}`,
      description: `Aluno com risco elevado (${student.risk_score.toFixed(1)}). Realizar contato preventivo e oferecer suporte.`,
      priority,
      category: 'engagement',
      tasks: [
        'Entrar em contato com o aluno',
        'Avaliar necessidades e dificuldades',
        'Oferecer recursos de apoio',
      ],
      estimated_days: 5,
    };
  }
}

export async function POST() {
  try {
    const supabase = await createClient();

    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    // For development: use a mock user if no authentication
    let currentUserId = user?.id;
    
    if (!currentUserId) {
      console.warn('⚠️ Usuário não autenticado - usando modo desenvolvimento');
      
      // Try to get any user from the database as fallback
      const { data: users } = await supabase
        .from('students')
        .select('id')
        .limit(1);
      
      if (users && users.length > 0) {
        currentUserId = users[0].id; // Use first student ID as mock
        console.log('📝 Usando ID mock para desenvolvimento:', currentUserId);
      } else {
        // Generate a temporary UUID if no users exist
        currentUserId = '00000000-0000-0000-0000-000000000000';
        console.log('📝 Usando UUID temporário');
      }
    }

    // Fetch high-risk students (risk_score >= 7)
    const { data: highRiskStudents, error: studentsError } = await supabase
      .from('students')
      .select('id, name, email, course, risk_score, attendance, grades, engagement, financial_status')
      .gte('risk_score', 7)
      .order('risk_score', { ascending: false })
      .limit(20); // Limit to avoid timeout

    if (studentsError) {
      return NextResponse.json({
        success: false,
        error: studentsError.message,
      }, { status: 500 });
    }

    if (!highRiskStudents || highRiskStudents.length === 0) {
      return NextResponse.json({
        success: true,
        message: "Nenhum aluno de alto risco encontrado",
        created: 0,
      });
    }

    // Check which students already have action plans
    const { data: existingPlans } = await supabase
      .from('action_plans')
      .select('student_id')
      .in('student_id', highRiskStudents.map(s => s.id))
      .in('status', ['todo', 'in_progress', 'scheduled']);

    const studentsWithPlans = new Set(existingPlans?.map(p => p.student_id) || []);
    const studentsNeedingPlans = highRiskStudents.filter(s => !studentsWithPlans.has(s.id));

    if (studentsNeedingPlans.length === 0) {
      return NextResponse.json({
        success: true,
        message: "Todos os alunos de alto risco já possuem planos de ação ativos",
        created: 0,
        total: highRiskStudents.length,
      });
    }

    console.log(`Gerando ${studentsNeedingPlans.length} planos de ação com IA...`);

    // Generate action plans with AI (process in batches)
    const actionPlansToInsert = [];
    
    for (const student of studentsNeedingPlans) {
      console.log(`Gerando plano para: ${student.name}`);
      
      const aiPlan = await generateActionPlanWithAI(student);
      
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + aiPlan.estimated_days);

      actionPlansToInsert.push({
        student_id: student.id,
        title: aiPlan.title,
        description: `${aiPlan.description}\n\n📋 TAREFAS:\n${aiPlan.tasks.map((task, i) => `${i + 1}. ${task}`).join('\n')}`,
        status: 'todo',
        priority: aiPlan.priority,
        category: aiPlan.category,
        created_by: currentUserId,
        due_date: dueDate.toISOString(),
        tags: ['ia-gerado', 'alto-risco', aiPlan.category],
      });
    }

    // Insert action plans
    const { data: createdPlans, error: insertError } = await supabase
      .from('action_plans')
      .insert(actionPlansToInsert)
      .select();

    if (insertError) {
      console.error('Error inserting action plans:', insertError);
      return NextResponse.json({
        success: false,
        error: insertError.message,
      }, { status: 500 });
    }

    console.log(`✅ ${createdPlans?.length || 0} planos criados com sucesso!`);

    return NextResponse.json({
      success: true,
      message: `🤖 IA criou ${createdPlans?.length || 0} planos de ação personalizados com sucesso!`,
      created: createdPlans?.length || 0,
      total: highRiskStudents.length,
      skipped: studentsWithPlans.size,
      ai_generated: true,
    });

  } catch (error: any) {
    console.error('Error generating action plans:', error);
    return NextResponse.json({
      success: false,
      error: error.message,
    }, { status: 500 });
  }
}
