import CertificationModal from '@/components/education/CertificationModal';
import type { Certification } from '@/components/education/interface';
import { useCertifications, useDeleteCertification } from '@/hooks/useEducation';
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';

export const Route = createFileRoute('/dashboard/certifications')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: certifications = [], isLoading, error } = useCertifications();
  const [editingCertification, setEditingCertification] = useState<Certification | null>(null);
  const [mode, setMode] = useState<'add' | 'edit'>('add');
  const [open, setOpen] = useState(false);
  const deleteMutation = useDeleteCertification();

  const handleEdit = (c: Certification) => {
    setEditingCertification(c);
    setMode('edit');
    setOpen(true);
  };

  const handleAdd = () => {
    setEditingCertification(null);
    setMode('add');
    setOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Remove this certification? This can’t be undone.')) {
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
          Couldn't load certifications. Check your connection and try again.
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
            Certifications
          </h1>
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            {certifications.length} certification{certifications.length === 1 ? '' : 's'}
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
      {certifications.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-gray-300 py-16 text-center dark:border-neutral-700">
          <p className="text-sm text-gray-500 dark:text-neutral-400">
            No certifications yet. Add one to show up on your portfolio.
          </p>
        </div>
      )}

      {/* Certifications — grid of cards, 1 column on mobile, 2 up from sm */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {certifications.map((c) => (
          <div
            key={c.id}
            className="flex flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-5"
          >
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-semibold text-gray-900 dark:text-neutral-100">
                {c.name}
              </h3>
              <p className="mt-0.5 text-sm text-gray-500 dark:text-neutral-400">{c.issuer}</p>
              <p className="mt-1 text-xs text-gray-400 dark:text-neutral-500">
                Issued {new Date(c.issue_date).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'short',
                })}
              </p>
              {c.credential_link && (
                
                  <a href={c.credential_link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-sm font-medium text-gray-600 underline-offset-2 hover:underline dark:text-neutral-300"
                >
                  View credential
                </a>
              )}
            </div>

            {/* Actions — full width row, always visible on mobile (no hover-to-reveal) */}
            <div className="mt-4 flex gap-2 border-t border-gray-100 pt-3 dark:border-neutral-800">
              <button
                type="button"
                onClick={() => handleEdit(c)}
                className="flex-1 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(c.id)}
                disabled={deleteMutation.isPending}
                className="flex-1 rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <CertificationModal
          mode={mode}
          certification={editingCertification}
          onClose={() => {
            setOpen(false);
            setEditingCertification(null);
          }}
        />
      )}
    </div>
  );
}