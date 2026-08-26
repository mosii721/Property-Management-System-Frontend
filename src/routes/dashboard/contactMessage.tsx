import type { ContactMessage } from '@/components/about/interface';
import { useContactMessages, useDeleteContactMessage } from '@/hooks/useAbout';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/contactMessage')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: contactMessages = [], isLoading, error } = useContactMessages();
  const deleteMutation = useDeleteContactMessage();

  const handleDelete = (id: string) => {
    if (confirm('Delete this message? This can’t be undone.')) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 lg:p-8">
        <div className="animate-pulse space-y-3">
          <div className="h-20 rounded-xl bg-gray-200 dark:bg-neutral-800" />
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
          Couldn't load contact messages. Check your connection and try again.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-neutral-100 sm:text-xl">
          Contact Messages
        </h1>
        <p className="text-sm text-gray-500 dark:text-neutral-400">
          {contactMessages.length} message{contactMessages.length === 1 ? '' : 's'}
        </p>
      </div>

      {/* Empty state */}
      {contactMessages.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-gray-300 py-16 text-center dark:border-neutral-700">
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            No messages yet — they'll show up here when someone reaches out via your about page.
          </p>
        </div>
      )}

      {/* Messages list — stacked cards, full width on mobile */}
      <div className="space-y-3">
        {contactMessages.map((cm: ContactMessage) => (
          <div
            key={cm.id}
            className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-5"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3 className="truncate text-sm font-semibold text-gray-900 dark:text-neutral-100">
                    {cm.name}
                  </h3>
                  
                    <a href={`mailto:${cm.email}`}
                    className="truncate text-xs font-medium text-gray-500 underline-offset-2 hover:underline dark:text-neutral-400"
                  >
                    {cm.email}
                  </a>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-gray-700 dark:text-neutral-300">
                  {cm.message}
                </p>
                <p className="mt-2 text-xs text-gray-400 dark:text-neutral-500">
                  {new Date(cm.createdAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>

              {/* Delete only — no edit for inbound visitor messages */}
              <button
                type="button"
                onClick={() => handleDelete(cm.id)}
                disabled={deleteMutation.isPending}
                className="shrink-0 rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950 sm:self-start"
              >
                {deleteMutation.isPending ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}