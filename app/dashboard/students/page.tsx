import { createClient } from "@/lib/supabase-server";
import StudentsTable from "@/components/StudentsTable";
import { DeleteAllStudentsButton } from "@/components/DeleteAllStudentsButton";

export const dynamic = 'force-dynamic';

export default async function StudentsPage() {
  // Fetch students from Supabase
  const supabase = await createClient();
  
  // Get total count first
  const { count } = await supabase
    .from('students')
    .select('*', { count: 'exact', head: true });

  console.log(`Total students in database: ${count}`);

  // Fetch all students with range to bypass 1000 limit
  const { data: students, error } = await supabase
    .from('students')
    .select('*')
    .order('risk_score', { ascending: false })
    .range(0, (count || 10000) - 1); // Fetch all students

  if (error) {
    console.error('Error fetching students:', error);
  }

  console.log(`Fetched ${students?.length || 0} students`);

  // Transform Supabase data to match component expectations
  const transformedStudents = (students || []).map(student => ({
    id: student.id,
    studentId: student.email.split('@')[0], // Generate studentId from email
    name: student.name,
    course: student.course,
    period: student.semester,
    riskScore: student.risk_score,
    riskLevel: student.risk_score >= 8 ? 'Alto' : student.risk_score >= 5 ? 'Médio' : 'Baixo',
    status: 'Ativo',
    attendance: student.attendance || 0,
    lmsAccess: student.engagement || 0,
    gradesAvg: student.grades || 0,
    daysInactive: 0,
    lastActivity: student.last_interaction || new Date().toISOString(),
    institutionId: 1,
    createdAt: student.created_at,
    updatedAt: student.updated_at,
  }));

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-gray-500">
            Monitoramento de Alunos
          </h2>
          <p className="text-muted-foreground mt-1">
            Lista completa de alunos com indicadores de risco calculados.
          </p>
        </div>
        <DeleteAllStudentsButton studentCount={transformedStudents.length} />
      </div>

      <StudentsTable initialStudents={transformedStudents} />
    </div>
  );
}
