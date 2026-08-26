import z from "zod";
import type { Profile, CreateProfileInput } from "@/components/about/interface";
import { useCreateProfile, useUpdateProfile } from "@/hooks/useAbout";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { CircleX } from "lucide-react";

const formSchema = z.object({
    email: z
        .string()
        .email('Enter a valid email address'),
    name: z
        .string()
        .min(2, 'Name must be at least 2 characters')
        .max(100, 'Name must be at most 100 characters'),
    title: z
        .string()
        .min(2, 'Title must be at least 2 characters')
        .max(100, 'Title must be at most 100 characters'),
    phone: z
        .string()
        .min(10, 'Phone number must be at least 10 characters')
        .max(20, 'Phone number must be at most 20 characters'),
    bio: z
        .string()
        .max(500, 'Bio must be at most 500 characters')
        .optional()
        .or(z.literal('')),
    profile_photo: z
        .string()
        .optional()
        .or(z.literal('')),
    location: z
        .string()
        .max(100, 'Location must be at most 100 characters')
        .optional()
        .or(z.literal('')),
    github: z
        .string()
        .min(1, 'GitHub URL is required'),
    linkedln: z
        .string()
        .optional()
        .or(z.literal('')),
})

export type ProfileFormData = z.infer<typeof formSchema>

const validateField = <T,>(value: T, schema: z.ZodType<T>) => {
    const result = schema.safeParse(value);
    if (!result.success) {
        return result.error.issues[0]?.message || 'Validation error';
    }
    return undefined;
};

interface ProfileModalProps {
    readonly mode: 'add' | 'edit';
    readonly profile: Profile | null;
    readonly onClose: () => void;
}

function ProfileModal({ mode, profile, onClose }: ProfileModalProps) {
    const createMutation = useCreateProfile();
    const updateMutation = useUpdateProfile();
    const isPending = createMutation.isPending || updateMutation.isPending;

    const form = useForm({
        defaultValues: {
            email: profile?.email ?? '',
            name: profile?.name ?? '',
            title: profile?.title ?? '',
            bio: profile?.bio ?? '',
            phone: profile?.phone ?? '',
            profile_photo: profile?.profile_photo ?? '',
            location: profile?.location ?? '',
            github: profile?.github ?? '',
            linkedln: profile?.linkedln ?? '',
        } as ProfileFormData,
        onSubmit: async ({ value }) => {
            const result = formSchema.safeParse(value);
            if (!result.success) {
                console.error('Validation failed:', result.error.issues);
                toast.error('Please fix validation errors before submitting');
                return;
            }

            const payload: CreateProfileInput = {
                ...result.data,
                bio: result.data.bio || undefined,
                profile_photo: result.data.profile_photo || undefined,
                location: result.data.location || undefined,
                linkedln: result.data.linkedln || undefined,
            };

            try {
                if (mode === 'add') {
                    await createMutation.mutateAsync(payload);
                    toast.success('Profile created successfully!');
                } else if (profile) {
                    await updateMutation.mutateAsync({ id: profile.id, ...payload });
                    toast.success('Profile updated successfully!');
                }
                onClose();
            } catch (error) {
                console.error('Error saving profile:', error);
                toast.error('Failed to save profile. Please try again.');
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
                        {mode === 'add' ? 'Add Profile' : 'Edit Profile'}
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
                                    placeholder="Enter name" />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="email"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.email),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.email),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Email </label>
                                <input type="email" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="Enter email" />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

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
                                    placeholder="e.g. Backend Developer" />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="bio"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.bio),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.bio),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Bio </label>
                                <textarea id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    rows={3}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="Enter bio" />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="phone"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.phone),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.phone),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Phone </label>
                                <input type="text" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="Enter phone number" />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="github"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.github),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.github),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> GitHub </label>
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
                        name="linkedln"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.linkedln),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.linkedln),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> LinkedIn </label>
                                <input type="text" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="https://linkedin.com/in/..." />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="profile_photo"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.profile_photo),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.profile_photo),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Photo URL </label>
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
                                        : (mode === 'add' ? 'Add Profile' : 'Update Profile')}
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
                        Error saving profile: {(createMutation.error || updateMutation.error)?.message}
                    </div>
                )}
            </div>
        </div>
    )
}

export default ProfileModal