import { useCertifications, useEducations } from '@/hooks/useEducation';
import { createFileRoute } from '@tanstack/react-router'
import Header from '@/components/Header';
import { useState } from 'react';

export const Route = createFileRoute('/education')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: educations = [], isLoading: educationsLoading, error: educationsError } = useEducations();
  const { data: certifications = [], isLoading: certificationsLoading } = useCertifications();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const isLoading = educationsLoading || certificationsLoading;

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

  if (educationsError) {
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

  return (
    <div>
      <Header isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      
      {/* Education */}
      <section className="mb-16 sm:mb-24">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-neutral-100 sm:text-4xl lg:text-5xl">
          Education
        </h1>

        {educations.length === 0 ? (
          <p className="mt-6 text-sm text-gray-500 dark:text-neutral-400">
            Nothing here yet.
          </p>
        ) : (
          <div className="relative mt-10 space-y-10 border-l-2 border-gray-200 pl-6 dark:border-neutral-800 sm:pl-8">
            {educations.map((edu) => (
              <div key={edu.id} className="relative">
                <span className="absolute -left-[calc(1.5rem+5px)] top-1.5 h-3 w-3 rounded-full bg-gray-900 dark:bg-neutral-100 sm:-left-[calc(2rem+5px)]" />
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-neutral-500">
                  {new Date(edu.start_date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                  {' — '}
                  {edu.end_date
                    ? new Date(edu.end_date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })
                    : 'Present'}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-gray-900 dark:text-neutral-100 sm:text-xl">
                  {edu.degree}
                </h3>
                <p className="mt-0.5 text-sm text-gray-600 dark:text-neutral-400">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Certifications */}
      <section>
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-neutral-100 sm:text-4xl lg:text-5xl">
          Certifications
        </h2>

        {certifications.length === 0 ? (
          <p className="mt-6 text-sm text-gray-500 dark:text-neutral-400">
            Nothing here yet.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {certifications.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 sm:p-6"
              >
                <h3 className="text-base font-semibold text-gray-900 dark:text-neutral-100 sm:text-lg">
                  {c.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-neutral-400">{c.issuer}</p>
                <p className="mt-2 text-xs text-gray-400 dark:text-neutral-500">
                  Issued {new Date(c.issue_date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                </p>
                {c.credential_link && (
                  
                    <a href={c.credential_link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gray-700 underline-offset-2 hover:underline dark:text-neutral-300"
                  >
                    View credential →
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
    </div>
  );
}