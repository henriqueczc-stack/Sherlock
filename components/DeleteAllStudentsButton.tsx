"use client";

import { useState } from "react";
import { Trash2, AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";

interface DeleteAllStudentsButtonProps {
  studentCount: number;
}

export function DeleteAllStudentsButton({ studentCount }: DeleteAllStudentsButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch('/api/students/delete-all', {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        alert(`✅ ${data.count} alunos foram removidos com sucesso!`);
        router.refresh(); // Refresh the page to show empty table
        setShowConfirm(false);
      } else {
        alert('❌ Erro ao remover alunos. Tente novamente.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('❌ Erro ao conectar com o servidor.');
    } finally {
      setIsDeleting(false);
    }
  };

  if (studentCount === 0) {
    return null; // Don't show button if no students
  }

  return (
    <div className="flex flex-col items-end gap-2">
      {!showConfirm ? (
        <button
          onClick={() => setShowConfirm(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors text-sm font-medium"
        >
          <Trash2 className="size-4" />
          Apagar Todos ({studentCount})
        </button>
      ) : (
        <div className="glass p-4 rounded-xl border-2 border-red-500/30 bg-red-50 dark:bg-red-950/20 space-y-3">
          <div className="flex items-start gap-2">
            <AlertTriangle className="size-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-red-900 dark:text-red-200">
                Tem certeza?
              </p>
              <p className="text-xs text-red-700 dark:text-red-300 mt-1">
                Esta ação irá remover <strong>{studentCount} alunos</strong> permanentemente do banco de dados.
              </p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="flex-1 px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
            >
              {isDeleting ? 'Removendo...' : 'Sim, Apagar Tudo'}
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              disabled={isDeleting}
              className="flex-1 px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm font-medium"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
