import type { Profile } from '@/components/about/interface';
import ProfileModal from '@/components/about/ProfileModal';
import { useDeleteProfile, useProfiles } from '@/hooks/useAbout';
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';


export const Route = createFileRoute('/dashboard/profile')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: profiles = [], isLoading, error } = useProfiles();
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);
  const [mode, setMode] = useState<'add' | 'edit'>('add');
  const [open, setOpen] = useState(false);
  const deleteMutation = useDeleteProfile();

  const profile = profiles[0]; // single "about" profile

  const handleEdit = (p: Profile) => {
    setEditingProfile(p);
    setMode('edit');
    setOpen(true);
  };

  const handleAdd = () => {
    setEditingProfile(null);
    setMode('add');
    setOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Remove this profile? This can’t be undone.')) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-24 w-24 rounded-full bg-gray-200 dark:bg-neutral-800" />
          <div className="h-4 w-40 rounded bg-gray-200 dark:bg-neutral-800" />
          <div className="h-3 w-64 rounded bg-gray-200 dark:bg-neutral-800" />
        </div>
      </div>
    );
  }

  if (error) {
    console.log(error)
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          Couldn't load your profile. Check your connection and try again.
        </p>
      </div>
      
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 lg:p-8">
      <h1 className="mb-6 text-lg font-semibold text-gray-900 dark:text-neutral-100 sm:text-xl">
        Profile
      </h1>

      {/* Empty state */}
      {!profile && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-gray-300 py-16 text-center dark:border-neutral-700">
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            No profile yet. Add one to show up on your portfolio.
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
          >
            Add profile
          </button>
        </div>
      )}

      {/* Profile card */}
      {profile && (
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:text-left">
            <img
              src={profile.profile_photo || '/avatar-placeholder.png'}
              alt={profile.name}
              className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-gray-100 dark:ring-neutral-800 sm:h-24 sm:w-24"
            />

            <div className="min-w-0 flex-1">
              <h2 className="truncate text-base font-semibold text-gray-900 dark:text-neutral-100 sm:text-lg">
                {profile.name}
              </h2>
              <p className="text-sm text-gray-500 dark:text-neutral-400">{profile.title}</p>
              {profile.location && (
                <p className="mt-0.5 text-xs text-gray-400 dark:text-neutral-500">
                  {profile.location}
                </p>
              )}
              {profile.bio && (
                <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-neutral-300">
                  {profile.bio}
                </p>
              )}

              <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm sm:justify-start">
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-gray-600 underline-offset-2 hover:underline dark:text-neutral-300"
                  >
                    GitHub
                  </a>
                )}

                {profile.linkedln && (
                  <a
                    href={profile.linkedln}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-gray-600 underline-offset-2 hover:underline dark:text-neutral-300"
                  >
                    LinkedIn
                  </a>
                )}

                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium text-gray-600 underline-offset-2 hover:underline dark:text-neutral-300"
                  >
                    {profile.email}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t border-gray-100 pt-4 dark:border-neutral-800 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => handleDelete(profile.id)}
              disabled={deleteMutation.isPending}
              className="rounded-full px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:text-red-400 dark:hover:bg-red-950"
            >
              {deleteMutation.isPending ? 'Removing…' : 'Remove'}
            </button>
            <button
              type="button"
              onClick={() => handleEdit(profile)}
              className="rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
            >
              Edit profile
            </button>
          </div>
        </div>
      )}

      {open && (
        <ProfileModal
          mode={mode}
          profile={editingProfile}
          onClose={() => {
            setOpen(false);
            setEditingProfile(null);
          }}
        />
      )}
    </div>
  );
}