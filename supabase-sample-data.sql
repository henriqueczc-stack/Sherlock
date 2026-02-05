INSERT INTO students (name, email, course, semester, risk_score, attendance, grades, engagement, financial_status) VALUES
('Ana Silva', 'ana.silva@example.com', 'Engenharia de Software', 3, 8.5, 65.0, 6.2, 45.0, 'Inadimplente'),
('Bruno Costa', 'bruno.costa@example.com', 'Medicina', 2, 9.2, 55.0, 5.8, 30.0, 'Inadimplente'),
('Carlos Souza', 'carlos.souza@example.com', 'Direito', 4, 7.8, 70.0, 6.5, 50.0, 'Regular'),
('Diana Lima', 'diana.lima@example.com', 'Engenharia Civil', 1, 6.5, 75.0, 7.0, 60.0, 'Regular'),
('Eduardo Santos', 'eduardo.santos@example.com', 'Medicina', 5, 8.9, 60.0, 6.0, 40.0, 'Inadimplente'),
('Fernanda Oliveira', 'fernanda.oliveira@example.com', 'Administração', 2, 5.2, 80.0, 7.5, 70.0, 'Regular'),
('Gabriel Pereira', 'gabriel.pereira@example.com', 'Direito', 3, 9.5, 50.0, 5.5, 25.0, 'Inadimplente'),
('Helena Martins', 'helena.martins@example.com', 'Engenharia de Software', 4, 4.3, 85.0, 8.0, 75.0, 'Regular'),
('Igor Alves', 'igor.alves@example.com', 'Medicina', 1, 7.1, 68.0, 6.8, 55.0, 'Regular'),
('Julia Rocha', 'julia.rocha@example.com', 'Administração', 3, 8.7, 58.0, 6.3, 42.0, 'Inadimplente'),
('Lucas Ferreira', 'lucas.ferreira@example.com', 'Direito', 2, 6.8, 72.0, 7.2, 58.0, 'Regular'),
('Mariana Gomes', 'mariana.gomes@example.com', 'Engenharia Civil', 4, 9.8, 45.0, 5.2, 20.0, 'Inadimplente');

INSERT INTO actions (student_id, title, description, status, priority, assigned_to, due_date) 
SELECT 
  id,
  'Contatar aluno sobre frequência',
  'Aluno com baixa frequência nas últimas semanas',
  'todo',
  'high',
  'Coordenação Pedagógica',
  NOW() + INTERVAL '3 days'
FROM students WHERE risk_score > 8.0 LIMIT 3;

INSERT INTO actions (student_id, title, description, status, priority, assigned_to, due_date) 
SELECT 
  id,
  'Agendar reunião com responsáveis',
  'Discutir situação financeira e acadêmica',
  'progress',
  'medium',
  'Setor Financeiro',
  NOW() + INTERVAL '7 days'
FROM students WHERE financial_status = 'Inadimplente' LIMIT 4;

INSERT INTO interventions (
  name, group_name, responsible, target_students, attended_students,
  total_cost, realized_cost, financial_impact, status, priority, flag,
  start_date, end_date, progress
) VALUES
(
  'Tutoria Personalizada',
  'Engajamento Acadêmico',
  'Prof. Maria Silva',
  25, 18,
  15000.00, 10800.00, 180000.00,
  'in_progress', 'high', 'green',
  '2024-01-15', '2024-06-30', 72
),
(
  'Programa de Bolsas',
  'Suporte Financeiro',
  'Coord. João Santos',
  40, 35,
  120000.00, 105000.00, 480000.00,
  'in_progress', 'critical', 'green',
  '2024-02-01', '2024-12-31', 87
),
(
  'Monitoria de Reforço',
  'Engajamento Acadêmico',
  'Prof. Carlos Lima',
  30, 15,
  25000.00, 12500.00, 216000.00,
  'delayed', 'medium', 'yellow',
  '2024-01-20', '2024-05-30', 50
),
(
  'Atendimento Psicopedagógico',
  'Suporte Psicológico',
  'Psic. Ana Costa',
  20, 8,
  18000.00, 7200.00, 144000.00,
  'critical', 'high', 'red',
  '2024-03-01', '2024-07-31', 40
);

INSERT INTO funnel_data (intervention_id, identified, contacted, in_service, retained, completed)
SELECT 
  id,
  target_students,
  FLOOR(target_students * 0.88)::INTEGER,
  attended_students,
  FLOOR(attended_students * 0.67)::INTEGER,
  FLOOR(attended_students * 0.44)::INTEGER
FROM interventions;

SELECT 'students' as table_name, COUNT(*) as count FROM students
UNION ALL
SELECT 'actions', COUNT(*) FROM actions
UNION ALL
SELECT 'interventions', COUNT(*) FROM interventions
UNION ALL
SELECT 'funnel_data', COUNT(*) FROM funnel_data;
