import EducationModal from '@/components/education/EducationModal';
import type { Education } from '@/components/education/interface';
import { useDeleteEducation, useEducations } from '@/hooks/useEducation';
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';

export const Route = createFileRoute('/dashboard/education')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: educations = [], isLoading, error } = useEducations();
  const [editingEducation, setEditingEducation] = useState<Education | null>(null);
  const [mode, setMode] = useState<'add' | 'edit'>('add');
  const [open, setOpen] = useState(false);
  const deleteMutation = useDeleteEducation();

  const handleEdit = (e: Education) => {
    setEditingEducation(e);
    setMode('edit');
    setOpen(true);
  };

  const handleAdd = () => {
    setEditingEducation(null);
    setMode('add');
    setOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Remove this education entry? This can’t be undone.')) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 lg:p-8">
        <div className="animate-pulse space-y-3">
          <div className="h-20 rounded-xl bg-gray-200 dark:bg-neutral-800" />
          <div className="h-20 rounded-xl bg-gray-200 dark:bg-neutral-800" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 lg:p-8">
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          Couldn't load education. Check your connection and try again.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 dark:text-neutral-100 sm:text-xl">
            Education
          </h1>
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            {educations.length} entr{educations.length === 1 ? 'y' : 'ies'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="shrink-0 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
        >
          Add
        </button>
      </div>

      {/* Empty state */}
      {educations.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-gray-300 py-16 text-center dark:border-neutral-700">
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            No education entries yet. Add one to show up on your portfolio.
          </p>
        </div>
      )}

      {/* Education list — stacked cards */}
      <div className="space-y-3">
        {educations.map((edu) => (
          <div
            key={edu.id}
            className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:flex-row sm:items-start sm:justify-between sm:p-5"
          >
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-semibold text-gray-900 dark:text-neutral-100">
                {edu.institution}
              </h3>
              <p className="mt-0.5 text-sm text-gray-500 dark:text-neutral-400">{edu.degree}</p>
              <p className="mt-1 text-xs text-gray-400 dark:text-neutral-500">
                {new Date(edu.start_date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                {' — '}
                {edu.end_date
                  ? new Date(edu.end_date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })
                  : 'Present'}
              </p>
            </div>

            {/* Actions — full width row on mobile, inline on desktop */}
            <div className="flex gap-2 sm:shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(edu)}
                className="flex-1 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 sm:flex-none"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(edu.id)}
                disabled={deleteMutation.isPending}
                className="flex-1 rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950 sm:flex-none"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <EducationModal
          mode={mode}
          education={editingEducation}
          onClose={() => {
            setOpen(false);
            setEditingEducation(null);
          }}
        />
      )}
    </div>
  );
}