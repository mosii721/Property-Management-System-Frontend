import { useExperiences, useSkills } from '@/hooks/useExperience';
import { createFileRoute } from '@tanstack/react-router'
import Header from '@/components/Header';
import { useState } from 'react';

export const Route = createFileRoute('/experience')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: experiences = [], isLoading: experiencesLoading, error } = useExperiences();
  const { data: skills = [], isLoading: skillsLoading } = useSkills();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const isLoading = experiencesLoading || skillsLoading;

  if (isLoading) {
    return (
      <div>
      <Header isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="animate-pulse space-y-4">
          <div className="h-10 w-1/2 rounded bg-gray-200 dark:bg-neutral-800" />
          <div className="h-24 rounded bg-gray-200 dark:bg-neutral-800" />
          <div className="h-24 rounded bg-gray-200 dark:bg-neutral-800" />
        </div>
      </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Header isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          Couldn't load this page right now. Please try again shortly.
        </p>
      </div>
      </div>
    );
  }

  // group skills by Category — skills without a Category land under "Other"
  const groupedSkills = skills.reduce<Record<string, typeof skills>>((acc, skill) => {
    const key = skill.Category?.trim() || 'Other';
    acc[key] = acc[key] ? [...acc[key], skill] : [skill];
    return acc;
  }, {});

  return (
    <div>
      <Header isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      
      {/* Experience */}
      <section className="mb-16 sm:mb-24">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-neutral-100 sm:text-4xl lg:text-5xl">
          Experience
        </h1>

        {experiences.length === 0 ? (
          <p className="mt-6 text-sm text-gray-500 dark:text-neutral-400">
            Nothing here yet.
          </p>
        ) : (
          <div className="relative mt-10 space-y-12 border-l-2 border-gray-200 pl-6 dark:border-neutral-800 sm:pl-8">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative">
                <span className="absolute -left-[calc(1.5rem+5px)] top-1.5 h-3 w-3 rounded-full bg-gray-900 dark:bg-neutral-100 sm:-left-[calc(2rem+5px)]" />
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-neutral-500">
                  {new Date(exp.start_date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                  {' — '}
                  {exp.end_date
                    ? new Date(exp.end_date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })
                    : 'Present'}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-gray-900 dark:text-neutral-100 sm:text-xl">
                  {exp.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-gray-600 dark:text-neutral-400">
                  {exp.company}
                </p>
                {exp.description && (
                  <p className="mt-3 max-w-2xl whitespace-pre-wrap text-sm leading-relaxed text-gray-700 dark:text-neutral-300 sm:text-base">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-neutral-100 sm:text-4xl lg:text-5xl">
          Skills
        </h2>

        {skills.length === 0 ? (
          <p className="mt-6 text-sm text-gray-500 dark:text-neutral-400">
            Nothing here yet.
          </p>
        ) : (
          <div className="mt-10 space-y-8">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div key={category}>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-400 dark:text-neutral-500">
                  {category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {categorySkills.map((s) => (
                    <span
                      key={s.id}
                      className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-800 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
                    >
                      {s.name}
                      {s.level && (
                        <span className="ml-1.5 text-gray-400 dark:text-neutral-500">· {s.level}</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
    </div>
  );
}