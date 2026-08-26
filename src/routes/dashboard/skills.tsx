import type { Skill } from '@/components/experience/interface';
import SkillsModal from '@/components/experience/SkillsModal';
import { useDeleteSkill, useSkills } from '@/hooks/useExperience';
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';

export const Route = createFileRoute('/dashboard/skills')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: skills = [], isLoading, error } = useSkills();
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [mode, setMode] = useState<'add' | 'edit'>('add');
  const [open, setOpen] = useState(false);
  const deleteMutation = useDeleteSkill();

  const handleEdit = (s: Skill) => {
    setEditingSkill(s);
    setMode('edit');
    setOpen(true);
  };

  const handleAdd = () => {
    setEditingSkill(null);
    setMode('add');
    setOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Remove this skill? This can’t be undone.')) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 lg:p-8">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-9 w-24 animate-pulse rounded-full bg-gray-200 dark:bg-neutral-800" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 lg:p-8">
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          Couldn't load skills. Check your connection and try again.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 dark:text-neutral-100 sm:text-xl">
            Skills
          </h1>
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            {skills.length} skill{skills.length === 1 ? '' : 's'}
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
      {skills.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-gray-300 py-16 text-center dark:border-neutral-700">
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            No skills yet. Add one to show up on your portfolio.
          </p>
        </div>
      )}

      {/* Skills — wrapping pill cards */}
      <div className="flex flex-wrap gap-2">
        {skills.map((s) => (
          <div
            key={s.id}
            className="group flex items-center gap-2 rounded-full border border-gray-200 bg-white py-1.5 pl-4 pr-1.5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="flex items-center gap-1.5 text-sm">
              <span className="font-medium text-gray-900 dark:text-neutral-100">{s.name}</span>
              {s.level && (
                <span className="text-gray-400 dark:text-neutral-500">· {s.level}</span>
              )}
              {s.Category && (
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500 dark:bg-neutral-800 dark:text-neutral-400">
                  {s.Category}
                </span>
              )}
            </div>

            {/* Actions — always visible on mobile, since hover doesn't exist there */}
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => handleEdit(s)}
                aria-label={`Edit ${s.name}`}
                className="rounded-full p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
              >
                ✎
              </button>
              <button
                type="button"
                onClick={() => handleDelete(s.id)}
                disabled={deleteMutation.isPending}
                aria-label={`Delete ${s.name}`}
                className="rounded-full p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50 dark:hover:bg-red-950 dark:hover:text-red-400"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <SkillsModal
          mode={mode}
          skill={editingSkill}
          onClose={() => {
            setOpen(false);
            setEditingSkill(null);
          }}
        />
      )}
    </div>
  );
}