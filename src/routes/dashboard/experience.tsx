import ExperienceModal from '@/components/experience/ExperienceModal';
import type { Experience } from '@/components/experience/interface';
import { useDeleteExperience, useExperiences } from '@/hooks/useExperience';
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';

export const Route = createFileRoute('/dashboard/experience')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: experiences = [], isLoading, error } = useExperiences();
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const [mode, setMode] = useState<'add' | 'edit'>('add');
  const [open, setOpen] = useState(false);
  const deleteMutation = useDeleteExperience();

  const handleEdit = (exp: Experience) => {
    setEditingExperience(exp);
    setMode('edit');
    setOpen(true);
  };

  const handleAdd = () => {
    setEditingExperience(null);
    setMode('add');
    setOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Remove this experience? This can’t be undone.')) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 lg:p-8">
        <div className="animate-pulse space-y-3">
          <div className="h-24 rounded-xl bg-gray-200 dark:bg-neutral-800" />
          <div className="h-24 rounded-xl bg-gray-200 dark:bg-neutral-800" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 lg:p-8">
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          Couldn't load experience. Check your connection and try again.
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
            Experience
          </h1>
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            {experiences.length} entr{experiences.length === 1 ? 'y' : 'ies'}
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
      {experiences.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-gray-300 py-16 text-center dark:border-neutral-700">
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            No experience entries yet. Add one to show up on your portfolio.
          </p>
        </div>
      )}

      {/* Experience list */}
      <div className="space-y-3">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-5"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-gray-900 dark:text-neutral-100">
                  {exp.role}
                </h3>
                <p className="mt-0.5 text-sm text-gray-500 dark:text-neutral-400">{exp.company}</p>
                <p className="mt-1 text-xs text-gray-400 dark:text-neutral-500">
                  {new Date(exp.start_date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                  {' — '}
                  {exp.end_date
                    ? new Date(exp.end_date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })
                    : 'Present'}
                </p>
                {exp.description && (
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-gray-700 dark:text-neutral-300">
                    {exp.description}
                  </p>
                )}
              </div>

              {/* Actions — full width row on mobile, inline column on desktop */}
              <div className="flex shrink-0 gap-2 sm:flex-col">
                <button
                  type="button"
                  onClick={() => handleEdit(exp)}
                  className="flex-1 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 sm:flex-none"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(exp.id)}
                  disabled={deleteMutation.isPending}
                  className="flex-1 rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950 sm:flex-none"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <ExperienceModal
          mode={mode}
          experience={editingExperience}
          onClose={() => {
            setOpen(false);
            setEditingExperience(null);
          }}
        />
      )}
    </div>
  );
}