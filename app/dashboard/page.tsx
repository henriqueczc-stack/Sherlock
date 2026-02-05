import { createClient } from "@/lib/supabase-server";
import DashboardContent from "@/components/DashboardContent";

// Prevent caching for real-time dashboard updates
export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const supabase = await createClient();

  // Get total count of students
  const { count: totalStudents, error: countError } = await supabase
    .from('students')
    .select('*', { count: 'exact', head: true });

  if (countError) {
    console.error('Error counting students:', countError);
  }

  // Get count by risk levels using aggregation
  const { count: riskHighCount } = await supabase
    .from('students')
    .select('*', { count: 'exact', head: true })
    .gte('risk_score', 8);

  const { count: riskMediumCount } = await supabase
    .from('students')
    .select('*', { count: 'exact', head: true })
    .gte('risk_score', 5)
    .lt('risk_score', 8);

  const { count: riskLowCount } = await supabase
    .from('students')
    .select('*', { count: 'exact', head: true })
    .lt('risk_score', 5);

  // Fetch top high-risk students for the priority list
  const { data: topRiskStudents, error } = await supabase
    .from('students')
    .select('*')
    .gte('risk_score', 5)
    .order('risk_score', { ascending: false })
    .limit(50); // Get top 50 for the priority list

  if (error) {
    console.error('Error fetching top risk students:', error);
  }

  const topRisks = (topRiskStudents || []).map(student => ({
    id: student.id,
    name: student.name,
    email: student.email,
    course: student.course,
    semester: student.semester,
    risk_score: student.risk_score,
    attendance: student.attendance || 0,
    grades: student.grades || 0,
    engagement: student.engagement || 0,
    financial_status: student.financial_status || 'Regular',
    responsible: 'Não atribuído',
  }));

  const stats = {
    totalStudents: totalStudents || 0,
    riskHigh: riskHighCount || 0,
    riskMedium: riskMediumCount || 0,
    riskLow: riskLowCount || 0,
  };

  console.log('Dashboard Stats:', stats);
  console.log('Top Risk Students:', topRisks.length);

  return <DashboardContent stats={stats} topRisks={topRisks} />;
}
