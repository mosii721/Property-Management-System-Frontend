import z from "zod";
import type { Education, CreateEducationInput } from "@/components/education/interface";
import { useCreateEducation, useUpdateEducation } from "@/hooks/useEducation";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { CircleX } from "lucide-react";

const formSchema = z.object({
    institution: z
        .string()
        .min(2, 'Institution must be at least 2 characters')
        .max(150, 'Institution must be at most 150 characters'),
    degree: z
        .string()
        .min(2, 'Degree must be at least 2 characters')
        .max(150, 'Degree must be at most 150 characters'),
    start_date: z
        .string()
        .min(1, 'Start date is required'),
    end_date: z
        .string()
        .optional()
        .or(z.literal('')),
})

export type EducationFormData = z.infer<typeof formSchema>

const validateField = <T,>(value: T, schema: z.ZodType<T>) => {
    const result = schema.safeParse(value);
    if (!result.success) {
        return result.error.issues[0]?.message || 'Validation error';
    }
    return undefined;
};

interface EducationModalProps {
    readonly mode: 'add' | 'edit';
    readonly education: Education | null;
    readonly onClose: () => void;
}

function EducationModal({ mode, education, onClose }: EducationModalProps) {
    const createMutation = useCreateEducation();
    const updateMutation = useUpdateEducation();
    const isPending = createMutation.isPending || updateMutation.isPending;

    const form = useForm({
        defaultValues: {
            institution: education?.institution ?? '',
            degree: education?.degree ?? '',
            start_date: education?.start_date ?? '',
            end_date: education?.end_date ?? '',
        } as EducationFormData,
        onSubmit: async ({ value }) => {
            const result = formSchema.safeParse(value);
            if (!result.success) {
                console.error('Validation failed:', result.error.issues);
                toast.error('Please fix validation errors before submitting');
                return;
            }

            const payload: CreateEducationInput = {
                ...result.data,
                end_date: result.data.end_date || undefined,
            };

            try {
                if (mode === 'add') {
                    await createMutation.mutateAsync(payload);
                    toast.success('Education added successfully!');
                } else if (education) {
                    await updateMutation.mutateAsync({ id: education.id, ...payload });
                    toast.success('Education updated successfully!');
                }
                onClose();
            } catch (error) {
                console.error('Error saving education:', error);
                toast.error('Failed to save education. Please try again.');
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
                        {mode === 'add' ? 'Add Education' : 'Edit Education'}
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
                        name="institution"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.institution),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.institution),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Institution </label>
                                <input type="text" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="e.g. University of Nairobi" />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="degree"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.degree),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.degree),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Degree </label>
                                <input type="text" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="e.g. BSc Computer Science" />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="start_date"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.start_date),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.start_date),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Start Date </label>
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
                        name="end_date"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.end_date),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.end_date),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">
                                    End Date <span className="text-gray-400 font-normal">(leave blank if ongoing)</span>
                                </label>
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
                                        : (mode === 'add' ? 'Add Education' : 'Update Education')}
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
                        Error saving education: {(createMutation.error || updateMutation.error)?.message}
                    </div>
                )}
            </div>
        </div>
    )
}

export default EducationModal