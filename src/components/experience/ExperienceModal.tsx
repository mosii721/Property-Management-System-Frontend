import z from "zod";
import type { Experience, CreateExperienceInput } from "@/components/experience/interface";
import { useCreateExperience, useUpdateExperience } from "@/hooks/useExperience";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { CircleX } from "lucide-react";

const formSchema = z.object({
    company: z
        .string()
        .min(2, 'Company must be at least 2 characters')
        .max(150, 'Company must be at most 150 characters'),
    role: z
        .string()
        .min(2, 'Role must be at least 2 characters')
        .max(150, 'Role must be at most 150 characters'),
    start_date: z
        .string()
        .min(1, 'Start date is required'),
    end_date: z
        .string()
        .optional()
        .or(z.literal('')),
    description: z
        .string()
        .min(10, 'Description must be at least 10 characters')
        .max(1000, 'Description must be at most 1000 characters'),
})

export type ExperienceFormData = z.infer<typeof formSchema>

const validateField = <T,>(value: T, schema: z.ZodType<T>) => {
    const result = schema.safeParse(value);
    if (!result.success) {
        return result.error.issues[0]?.message || 'Validation error';
    }
    return undefined;
};

interface ExperienceModalProps {
    readonly mode: 'add' | 'edit';
    readonly experience: Experience | null;
    readonly onClose: () => void;
}

function ExperienceModal({ mode, experience, onClose }: ExperienceModalProps) {
    const createMutation = useCreateExperience();
    const updateMutation = useUpdateExperience();
    const isPending = createMutation.isPending || updateMutation.isPending;

    const form = useForm({
        defaultValues: {
            company: experience?.company ?? '',
            role: experience?.role ?? '',
            start_date: experience?.start_date ?? '',
            end_date: experience?.end_date ?? '',
            description: experience?.description ?? '',
        } as ExperienceFormData,
        onSubmit: async ({ value }) => {
            const result = formSchema.safeParse(value);
            if (!result.success) {
                console.error('Validation failed:', result.error.issues);
                toast.error('Please fix validation errors before submitting');
                return;
            }

            const payload: CreateExperienceInput = {
                ...result.data,
                end_date: result.data.end_date || undefined,
            };

            try {
                if (mode === 'add') {
                    await createMutation.mutateAsync(payload);
                    toast.success('Experience added successfully!');
                } else if (experience) {
                    await updateMutation.mutateAsync({ id: experience.id, ...payload });
                    toast.success('Experience updated successfully!');
                }
                onClose();
            } catch (error) {
                console.error('Error saving experience:', error);
                toast.error('Failed to save experience. Please try again.');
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
                        {mode === 'add' ? 'Add Experience' : 'Edit Experience'}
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
                        name="company"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.company),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.company),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Company </label>
                                <input type="text" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="e.g. Acme Corp" />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="role"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.role),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.role),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Role </label>
                                <input type="text" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="e.g. Backend Developer" />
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
                                    End Date <span className="text-gray-400 font-normal">(leave blank if current)</span>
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

                    <form.Field
                        name="description"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.description),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.description),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Description </label>
                                <textarea id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    rows={4}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="What did you do in this role?" />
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
                                        : (mode === 'add' ? 'Add Experience' : 'Update Experience')}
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
                        Error saving experience: {(createMutation.error || updateMutation.error)?.message}
                    </div>
                )}
            </div>
        </div>
    )
}

export default ExperienceModal