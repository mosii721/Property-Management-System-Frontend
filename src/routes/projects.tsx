import { useProjects } from '@/hooks/useProject';
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';
import type { Project } from '@/components/projects/interface';
import Header from '@/components/Header';

export const Route = createFileRoute('/projects')({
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
  const [activeFilter, setActiveFilter] = useState<typeof FILTERS[number]['value']>('all');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.type === activeFilter);

  if (isLoading) {
    return (
      <div>
        <Header isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="animate-pulse space-y-6">
            <div className="h-10 w-1/2 rounded bg-gray-200 dark:bg-neutral-800" />
            <div className="h-40 rounded-2xl bg-gray-200 dark:bg-neutral-800" />
            <div className="h-40 rounded-2xl bg-gray-200 dark:bg-neutral-800" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Header isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
            Couldn't load this page right now. Please try again shortly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Backdrop — closes the sidebar on outside click, dims the page underneath */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-neutral-100 sm:text-4xl lg:text-5xl">
          Projects
        </h1>
        <p className="mt-3 max-w-2xl text-base text-gray-500 dark:text-neutral-400 sm:text-lg">
          A selection of things I've built.
        </p>

        {/* Type filter bar — horizontally scrollable on mobile */}
        {projects.length > 0 && (
          <div className="mt-8 -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-10 sm:flex-wrap sm:px-0 sm:pb-0">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setActiveFilter(f.value)}
                className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  activeFilter === f.value
                    ? 'bg-gray-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'border border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {projects.length === 0 ? (
          <p className="mt-10 text-sm text-gray-500 dark:text-neutral-400">
            Nothing here yet.
          </p>
        ) : filteredProjects.length === 0 ? (
          <p className="mt-10 text-sm text-gray-500 dark:text-neutral-400">
            No projects match this filter.
          </p>
        ) : (
          <div className="mt-8 space-y-6 sm:mt-12 sm:space-y-8">
            {filteredProjects.map((p, i) => (
              <div
                key={p.id}
                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900 sm:p-10"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:gap-8">
                  <span className="text-3xl font-bold text-gray-200 dark:text-neutral-700 sm:text-5xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <span className="mb-2 inline-block w-fit rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600 dark:bg-neutral-800 dark:text-neutral-300">
                      {TYPE_LABELS[p.type]}
                    </span>

                    <h2 className="text-xl font-semibold text-gray-900 dark:text-neutral-100 sm:text-2xl lg:text-3xl">
                      {p.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-700 dark:text-neutral-300 sm:text-base">
                      {p.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      
                        <a href={p.github_link}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                      >
                        View code
                      </a>
                      {p.live_link && (
                        
                          <a href={p.live_link}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
                        >
                          View live →
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}