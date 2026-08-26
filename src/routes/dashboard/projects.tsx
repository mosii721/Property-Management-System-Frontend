import type { Project } from '@/components/projects/interface';
import ProjectModal from '@/components/projects/ProjectModal';
import { useDeleteProject, useProjects } from '@/hooks/useProject';
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';

export const Route = createFileRoute('/dashboard/projects')({
  component: RouteComponent,
})

const FILTERS = [
  { label: 'All', value: 'all' as const },
  { label: 'Backend', value: 'backend' as const },
  { label: 'Frontend', value: 'frontend' as const },
  { label: 'Fullstack', value: 'fullstack' as const },
  { label: 'Machine Learning', value: 'machine_learning' as const },
  { label: 'Other', value: 'other' as const },
];

const TYPE_LABELS: Record<Project['type'], string> = {
  backend: 'Backend',
  frontend: 'Frontend',
  fullstack: 'Fullstack',
  machine_learning: 'Machine Learning',
  other: 'Other',
};

function RouteComponent() {
  const { data: projects = [], isLoading, error } = useProjects();
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [mode, setMode] = useState<'add' | 'edit'>('add');
  const [open, setOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<typeof FILTERS[number]['value']>('all');
  const deleteMutation = useDeleteProject();

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.type === activeFilter);

  const handleEdit = (p: Project) => {
    setEditingProject(p);
    setMode('edit');
    setOpen(true);
  };

  const handleAdd = () => {
    setEditingProject(null);
    setMode('add');
    setOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Remove this project? This can’t be undone.')) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="h-56 animate-pulse rounded-xl bg-gray-200 dark:bg-neutral-800" />
          <div className="h-56 animate-pulse rounded-xl bg-gray-200 dark:bg-neutral-800" />
          <div className="h-56 animate-pulse rounded-xl bg-gray-200 dark:bg-neutral-800" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 lg:p-8">
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          Couldn't load projects. Check your connection and try again.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 dark:text-neutral-100 sm:text-xl">
            Projects
          </h1>
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            {filteredProjects.length} of {projects.length} project{projects.length === 1 ? '' : 's'}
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

      {/* Type filter bar — horizontally scrollable on mobile */}
      <div className="mb-6 -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setActiveFilter(f.value)}
            className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
              activeFilter === f.value
                ? 'bg-gray-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                : 'border border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Empty state */}
      {filteredProjects.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-gray-300 py-16 text-center dark:border-neutral-700">
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            {projects.length === 0
              ? 'No projects yet. Add one to show up on your portfolio.'
              : 'No projects match this filter.'}
          </p>
        </div>
      )}

      {/* Projects grid — 1 col mobile, 2 tablet, 3 desktop */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((p) => (
          <div
            key={p.id}
            className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="flex flex-1 flex-col p-4">
              <span className="mb-2 w-fit rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600 dark:bg-neutral-800 dark:text-neutral-300">
                {TYPE_LABELS[p.type]}
              </span>

              <h3 className="truncate text-sm font-semibold text-gray-900 dark:text-neutral-100">
                {p.title}
              </h3>
              <p className="mt-1 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-700 dark:text-neutral-300">
                {p.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                
                  <a href={p.github_link}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-gray-600 underline-offset-2 hover:underline dark:text-neutral-300"
                >
                  GitHub
                </a>
                {p.live_link && (
                  
                    <a href={p.live_link}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-gray-600 underline-offset-2 hover:underline dark:text-neutral-300"
                  >
                    Live
                  </a>
                )}
              </div>

              {/* Actions — full width row, always visible */}
              <div className="mt-4 flex gap-2 border-t border-gray-100 pt-3 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => handleEdit(p)}
                  className="flex-1 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  disabled={deleteMutation.isPending}
                  className="flex-1 rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <ProjectModal
          mode={mode}
          project={editingProject}
          onClose={() => {
            setOpen(false);
            setEditingProject(null);
          }}
        />
      )}
    </div>
  );
}