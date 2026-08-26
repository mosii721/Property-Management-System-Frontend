import z from "zod";
import type { Project, CreateProjectInput } from "@/components/projects/interface";
import { useCreateProject, useUpdateProject } from "@/hooks/useProject";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { CircleX } from "lucide-react";

const formSchema = z.object({
    title: z
        .string()
        .min(2, 'Title must be at least 2 characters')
        .max(150, 'Title must be at most 150 characters'),
    description: z
        .string()
        .min(10, 'Description must be at least 10 characters')
        .max(1000, 'Description must be at most 1000 characters'),
    type: z.enum(['backend', 'frontend', 'fullstack', 'machine_learning', 'other'], {
        message: 'Project type must be one of the specified options',
    }),
    github_link: z
        .string()
        .min(1, 'GitHub link is required')
        .url('Enter a valid URL'),
    live_link: z
        .string()
        .optional()
        .or(z.literal('')),
})

export type ProjectFormData = z.infer<typeof formSchema>

const validateField = <T,>(value: T, schema: z.ZodType<T>) => {
    const result = schema.safeParse(value);
    if (!result.success) {
        return result.error.issues[0]?.message || 'Validation error';
    }
    return undefined;
};

interface ProjectModalProps {
    readonly mode: 'add' | 'edit';
    readonly project: Project | null;
    readonly onClose: () => void;
}

function ProjectModal({ mode, project, onClose }: ProjectModalProps) {
    const createMutation = useCreateProject();
    const updateMutation = useUpdateProject();
    const isPending = createMutation.isPending || updateMutation.isPending;

    const form = useForm({
        defaultValues: {
            title: project?.title ?? '',
            description: project?.description ?? '',
            type: project?.type ?? 'backend',
            github_link: project?.github_link ?? '',
            live_link: project?.live_link ?? '',
        } as ProjectFormData,
        onSubmit: async ({ value }) => {
            const result = formSchema.safeParse(value);
            if (!result.success) {
                console.error('Validation failed:', result.error.issues);
                toast.error('Please fix validation errors before submitting');
                return;
            }

            const payload: CreateProjectInput = {
                ...result.data,
                live_link: result.data.live_link || undefined,
            };

            try {
                if (mode === 'add') {
                    await createMutation.mutateAsync(payload);
                    toast.success('Project added successfully!');
                } else if (project) {
                    await updateMutation.mutateAsync({ id: project.id, ...payload });
                    toast.success('Project updated successfully!');
                }
                onClose();
            } catch (error) {
                console.error('Error saving project:', error);
                toast.error('Failed to save project. Please try again.');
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
                        {mode === 'add' ? 'Add Project' : 'Edit Project'}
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
                        name="title"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.title),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.title),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Title </label>
                                <input type="text" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="e.g. Personal Finance Tracker" />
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
                                    placeholder="What does this project do?" />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="type"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.type),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.type),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Type </label>
                                <select id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value as ProjectFormData['type'])}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}>
                                    <option value="backend">Backend</option>
                                    <option value="frontend">Frontend</option>
                                    <option value="fullstack">Fullstack</option>
                                    <option value="machine_learning">Machine Learning</option>
                                    <option value="other">Other</option>
                                </select>
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="github_link"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.github_link),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.github_link),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> GitHub Link </label>
                                <input type="text" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="https://github.com/..." />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="live_link"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.live_link),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.live_link),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Live Link </label>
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
                                        : (mode === 'add' ? 'Add Project' : 'Update Project')}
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
                        Error saving project: {(createMutation.error || updateMutation.error)?.message}
                    </div>
                )}
            </div>
        </div>
    )
}

export default ProjectModal