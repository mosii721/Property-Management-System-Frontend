import z from "zod";
import type { CreateContactMessageInput } from "@/components/about/interface";
import { useCreateContactMessage } from "@/hooks/useAbout";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { CircleX } from "lucide-react";

const formSchema = z.object({
    name: z
        .string()
        .min(2, 'Name must be at least 2 characters')
        .max(100, 'Name must be at most 100 characters'),
    email: z
        .string()
        .email('Enter a valid email address'),
    message: z
        .string()
        .min(10, 'Message must be at least 10 characters')
        .max(1000, 'Message must be at most 1000 characters'),
})

type SendMessageFormData = z.infer<typeof formSchema>

const validateField = <T,>(value: T, schema: z.ZodType<T>) => {
    const result = schema.safeParse(value);
    if (!result.success) {
        return result.error.issues[0]?.message || 'Validation error';
    }
    return undefined;
};

interface SendMessageModalProps {
    readonly onClose: () => void;
}

function SendMessageModal({ onClose }: SendMessageModalProps) {
    const createMutation = useCreateContactMessage();

    const form = useForm({
        defaultValues: {
            name: '',
            email: '',
            message: '',
        } as SendMessageFormData,
        onSubmit: async ({ value }) => {
            const result = formSchema.safeParse(value);
            if (!result.success) {
                console.error('Validation failed:', result.error.issues);
                toast.error('Please fix validation errors before submitting');
                return;
            }

            const payload: CreateContactMessageInput = result.data;

            try {
                await createMutation.mutateAsync(payload);
                toast.success("Message sent — I'll get back to you soon!");
                onClose();
            } catch (error) {
                console.error('Error sending message:', error);
                toast.error('Failed to send message. Please try again.');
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
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">Get in touch</h2>
                        <p className="mt-1 text-sm text-gray-500">I'll reply as soon as I can.</p>
                    </div>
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
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Your name </label>
                                <input type="text" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="Jane Doe" />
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
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Your email </label>
                                <input type="email" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="jane@company.com" />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field
                        name="message"
                        validators={{
                            onChange: ({ value }) => validateField(value, formSchema.shape.message),
                            onBlur: ({ value }) => validateField(value, formSchema.shape.message),
                        }}>
                        {(field) => (
                            <div>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Message </label>
                                <textarea id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    rows={4}
                                    className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        field.state.meta.errors.length > 0
                                            ? 'border-red-400 focus:ring-red-400'
                                            : 'border-gray-300'
                                    }`}
                                    placeholder="I'd love to talk about..." />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <div className="flex gap-2 pt-2">
                        <form.Subscribe
                            selector={(state) => [state.canSubmit, state.isSubmitting]}>
                            {([canSubmit, isSubmitting]) => (
                                <button type="submit" disabled={!canSubmit || createMutation.isPending}
                                    className={`w-full py-3 px-4 rounded-xl text-lg font-semibold tracking-wide transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                        canSubmit
                                            ? 'bg-gray-800 hover:bg-gray-500 text-white'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    }`}>
                                    {isSubmitting || createMutation.isPending ? 'Sending...' : 'Send message'}
                                </button>
                            )}
                        </form.Subscribe>
                    </div>
                </form>

                {createMutation.isError && (
                    <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                        Error sending message: {createMutation.error?.message}
                    </div>
                )}
            </div>
        </div>
    )
}

export default SendMessageModal