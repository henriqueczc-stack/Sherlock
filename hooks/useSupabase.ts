"use client";

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { Database } from '@/types/supabase';

type Student = Database['public']['Tables']['students']['Row'];
type Action = Database['public']['Tables']['actions']['Row'];
type Intervention = Database['public']['Tables']['interventions']['Row'];

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .order('risk_score', { ascending: false });

      if (error) throw error;
      setStudents(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }

  async function addStudent(student: Database['public']['Tables']['students']['Insert']) {
    try {
      const { data, error } = await supabase
        .from('students')
        .insert(student)
        .select()
        .single();

      if (error) throw error;
      setStudents([...students, data]);
      return { data, error: null };
    } catch (err) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      return { data: null, error };
    }
  }

  async function updateStudent(id: string, updates: Database['public']['Tables']['students']['Update']) {
    try {
      const { data, error } = await supabase
        .from('students')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setStudents(students.map(s => s.id === id ? data : s));
      return { data, error: null };
    } catch (err) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      return { data: null, error };
    }
  }

  async function deleteStudent(id: string) {
    try {
      const { error } = await supabase
        .from('students')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setStudents(students.filter(s => s.id !== id));
      return { error: null };
    } catch (err) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      return { error };
    }
  }

  return {
    students,
    loading,
    error,
    fetchStudents,
    addStudent,
    updateStudent,
    deleteStudent,
  };
}

export function useActions(studentId?: string) {
  const [actions, setActions] = useState<Action[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchActions();
  }, [studentId]);

  async function fetchActions() {
    try {
      setLoading(true);
      let query = supabase
        .from('actions')
        .select('*')
        .order('created_at', { ascending: false });

      if (studentId) {
        query = query.eq('student_id', studentId);
      }

      const { data, error } = await query;

      if (error) throw error;
      setActions(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }

  async function addAction(action: Database['public']['Tables']['actions']['Insert']) {
    try {
      const { data, error } = await supabase
        .from('actions')
        .insert(action)
        .select()
        .single();

      if (error) throw error;
      setActions([data, ...actions]);
      return { data, error: null };
    } catch (err) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      return { data: null, error };
    }
  }

  async function updateAction(id: string, updates: Database['public']['Tables']['actions']['Update']) {
    try {
      const { data, error } = await supabase
        .from('actions')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setActions(actions.map(a => a.id === id ? data : a));
      return { data, error: null };
    } catch (err) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      return { data: null, error };
    }
  }

  async function deleteAction(id: string) {
    try {
      const { error } = await supabase
        .from('actions')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setActions(actions.filter(a => a.id !== id));
      return { error: null };
    } catch (err) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      return { error };
    }
  }

  return {
    actions,
    loading,
    error,
    fetchActions,
    addAction,
    updateAction,
    deleteAction,
  };
}

export function useInterventions() {
  const [interventions, setInterventions] = useState<Intervention[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchInterventions();
  }, []);

  async function fetchInterventions() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('interventions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setInterventions(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }

  async function addIntervention(intervention: Database['public']['Tables']['interventions']['Insert']) {
    try {
      const { data, error } = await supabase
        .from('interventions')
        .insert(intervention)
        .select()
        .single();

      if (error) throw error;
      setInterventions([data, ...interventions]);
      return { data, error: null };
    } catch (err) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      return { data: null, error };
    }
  }

  async function updateIntervention(id: string, updates: Database['public']['Tables']['interventions']['Update']) {
    try {
      const { data, error } = await supabase
        .from('interventions')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setInterventions(interventions.map(i => i.id === id ? data : i));
      return { data, error: null };
    } catch (err) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      return { data: null, error };
    }
  }

  async function deleteIntervention(id: string) {
    try {
      const { error } = await supabase
        .from('interventions')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setInterventions(interventions.filter(i => i.id !== id));
      return { error: null };
    } catch (err) {
      const error = err instanceof Error ? err.message : 'An error occurred';
      return { error };
    }
  }

  return {
    interventions,
    loading,
    error,
    fetchInterventions,
    addIntervention,
    updateIntervention,
    deleteIntervention,
  };
}
