import SendMessageModal from '@/components/about/SendMessageModal';
import { useProfiles } from '@/hooks/useAbout';
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';
import Header from '@/components/Header';

export const Route = createFileRoute('/about')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: profiles = [], isLoading, error } = useProfiles();
  const [messageOpen, setMessageOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const profile = profiles[0];

  if (isLoading) {
    return (
      <div>
        <Header isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 lg:p-12">
          <div className="animate-pulse space-y-4">
            <div className="h-10 w-2/3 rounded bg-gray-200 dark:bg-neutral-800" />
            <div className="h-5 w-1/3 rounded bg-gray-200 dark:bg-neutral-800" />
            <div className="h-24 rounded bg-gray-200 dark:bg-neutral-800" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    console.log(error)
    return (
      <div>
        <Header isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 lg:p-12">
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
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">

        {/* Hero */}
        <div className="mb-10 sm:mb-14">
          {!profile ? (
            <p className="text-sm text-gray-500 dark:text-neutral-400">
              Nothing to show here yet.
            </p>
          ) : (
            <>
              <p className="text-sm font-medium uppercase tracking-wide text-gray-500 dark:text-neutral-400">
                {profile.title}
              </p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 dark:text-neutral-100 sm:text-5xl lg:text-6xl">
                {profile.name}
              </h1>
              {profile.location && (
                <p className="mt-3 text-sm text-gray-500 dark:text-neutral-400">
                  {profile.location}
                </p>
              )}

              {profile.bio && (
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-700 dark:text-neutral-300 sm:text-lg">
                  {profile.bio}
                </p>
              )}
            </>
          )}

          {/* Contact + links — always visible regardless of whether a profile exists */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setMessageOpen(true)}
              className="rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
            >
              Get in touch
            </button>

            {profile?.email && (
              
                <a href={`mailto:${profile.email}`}
                className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
              >
                {profile.email}
              </a>
            )}

            
            {profile?.phone && (
                <a href={`tel:${profile.phone}`}
                className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
              >
                {profile.phone}
              </a>
            )}
            

            {profile?.github && (
              
                <a href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
              >
                GitHub
              </a>
            )}

            {profile?.linkedln && (
              
                <a href={profile.linkedln}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>

        {messageOpen && <SendMessageModal onClose={() => setMessageOpen(false)} />}
      </div>
    </div>
  );
}