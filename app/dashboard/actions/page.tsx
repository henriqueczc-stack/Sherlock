import { createClient } from "@/lib/supabase-server";
import ActionPlansClient from "@/components/ActionPlansClient";

export const dynamic = 'force-dynamic';

export default async function ActionsPage() {
  const supabase = await createClient();

  // Fetch all action plans with student data
  const { data: actionPlans, error } = await supabase
    .from('action_plans')
    .select(`
      *,
      student:students(id, name, email, course, risk_score)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching action plans:', error);
  }

  // Fetch students for creating new action plans
  const { data: students } = await supabase
    .from('students')
    .select('id, name, email, course, risk_score, attendance, grades, engagement, financial_status')
    .order('risk_score', { ascending: false })
    .limit(1000);

  // Get current user
  const { data: { user } } = await supabase.auth.getUser();

  // Transform data
  const transformedActions = (actionPlans || []).map(action => ({
    id: action.id,
    title: action.title,
    description: action.description,
    status: action.status,
    priority: action.priority,
    category: action.category,
    studentId: action.student_id,
    studentName: action.student?.name || 'Aluno não encontrado',
    studentCourse: action.student?.course || '',
    studentRiskScore: action.student?.risk_score || 0,
    assignedTo: action.assigned_to,
    assignedUserEmail: null, // Will be fetched separately if needed
    createdBy: action.created_by,
    createdUserEmail: null, // Will be fetched separately if needed
    dueDate: action.due_date,
    scheduledDate: action.scheduled_date,
    completedAt: action.completed_at,
    createdAt: action.created_at,
    updatedAt: action.updated_at,
    tags: action.tags || [],
  }));

  return (
    <ActionPlansClient 
      initialActions={transformedActions}
      currentUserId={user?.id}
      students={students || []}
    />
  );
}
