import z from "zod";
import type { Certification, CreateCertificationInput } from "@/components/education/interface";
import { useCreateCertification, useUpdateCertification } from "@/hooks/useEducation";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { CircleX } from "lucide-react";

const formSchema = z.object({
    name: z
        .string()
        .min(2, 'Name must be at least 2 characters')
        .max(150, 'Name must be at most 150 characters'),
    issuer: z
        .string()
        .min(2, 'Issuer must be at least 2 characters')
        .max(150, 'Issuer must be at most 150 characters'),
    issue_date: z
        .string()
        .min(1, 'Issue date is required'),
    credential_link: z
        .string()
        .min(1, 'Credential link is required')
        .url('Enter a valid URL'),
})

export type CertificationFormData = z.infer<typeof formSchema>

const validateField = <T,>(value: T, schema: z.ZodType<T>) => {
    const result = schema.safeParse(value);
    if (!result.success) {
        return result.error.issues[0]?.message || 'Validation error';
    }
    return undefined;
};

interface CertificationModalProps {
    readonly mode: 'add' | 'edit';
    readonly certification: Certification | null;
    readonly onClose: () => void;
}

function CertificationModal({ mode, certification, onClose }: CertificationModalProps) {
    const createMutation = useCreateCertification();
    const updateMutation = useUpdateCertification();
    const isPending = createMutation.isPending || updateMutation.isPending;

    const form = useForm({
        defaultValues: {
            name: certification?.name ?? '',
            issuer: certification?.issuer ?? '',
            issue_date: certification?.issue_date ?? '',
            credential_link: certification?.credential_link ?? '',
        } as CertificationFormData,
        onSubmit: async ({ value }) => {
            const result = formSchema.safeParse(value);
            if (!result.success) {
                console.error('Validation failed:', result.error.issues);
                toast.error('Please fix validation errors before submitting');
                return;
            }

            const payload: CreateCertificationInput = result.data;

            try {
                if (mode === 'add') {
                    await createMutation.mutateAsync(payload);
                    toast.success('Certification added successfully!');
                } else if (certification) {
                    await updateMutation.mutateAsync({ id: certification.id, ...payload });
                    toast.success('Certification updated successfully!');
                }
                onClose();
            } catch (error) {
                console.error('Error saving certification:', error);
                toast.error('Failed to save certification. Please try again.');
            }
        },
    });

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div role="button" className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4" onClick={handleBackdropClick}>
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {mode === 'add' ? 'Add Certification' : 'Edit Certification'}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
                        <CircleX />
                    </button>
                </div>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    form.handleSubmit();
                }} className="space-y-4">

                    <form.Field
                        name="name"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.name),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.name),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Name </label>
                                <input type="text" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="e.g. AWS Certified Developer" />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="issuer"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.issuer),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.issuer),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Issuer </label>
                                <input type="text" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="e.g. Amazon Web Services" />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="issue_date"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.issue_date),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.issue_date),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Issue Date </label>
                                <input type="date" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`} />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="credential_link"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.credential_link),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.credential_link),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Credential Link </label>
                                <input type="text" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="https://..." />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    {/* Submit Button */}
                    <div className="flex gap-2 pt-4">
                        <form.Subscribe
                            selector={(state) => [state.canSubmit, state.isSubmitting]}>
                            {([canSubmit, isSubmitting]) => (
                                <button type="submit" disabled={!canSubmit || isPending}
                                    className={`w-full py-3 px-4 rounded-xl text-lg font-semibold tracking-wide transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        canSubmit
                                            ? 'bg-gray-800 hover:bg-gray-500 text-white'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    }`}>
                                    {isSubmitting || isPending
                                        ? (mode === 'add' ? 'Adding...' : 'Updating...')
                                        : (mode === 'add' ? 'Add Certification' : 'Update Certification')}
                                </button>
                            )}
                        </form.Subscribe>
                        <button type="button" onClick={onClose} disabled={isPending}
                            className="flex-1 py-2 px-4 rounded-md font-medium bg-gray-500 hover:bg-gray-600 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500">
                            Cancel
                        </button>
                    </div>
                </form>

                {(createMutation.isError || updateMutation.isError) && (
                    <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                        Error saving certification: {(createMutation.error || updateMutation.error)?.message}
                    </div>
                )}
            </div>
        </div>
    )
}

export default CertificationModal