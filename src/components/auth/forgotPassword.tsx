import { useForm } from '@tanstack/react-form'
import { toast } from 'sonner'
import { useNavigate } from '@tanstack/react-router'
import { Mail } from 'lucide-react'
import React from 'react'
import { useRequestPasswordChange } from '@/hooks/loginHook'
// import your hook

function ForgotPassword() {
const navigate = useNavigate()
const requestOtpMutation = useRequestPasswordChange()

const form = useForm({
defaultValues: { email: '' },
onSubmit: async ({ value }) => {
try {
await requestOtpMutation.mutateAsync(value.email)
toast.success('OTP sent to your email')
navigate({ to: '/resetPassword', search: { email: value.email } })
} catch (error: any) {
console.error('Error sending OTP:', error)
toast.error(error.message || 'Failed to send OTP')
}
},
})

return ( 
<div className="max-w-lg mx-auto p-8 bg-white shadow-xl rounded-2xl mt-[12rem] border border-gray-100"> <div className="flex justify-center mb-2"> <Mail className="w-12 h-12 text-gray-800" /> </div> <h2 className="text-3xl font-bold text-blue-700 text-center tracking-tight">Forgot Password</h2> <p className="text-gray-600 text-center mb-6">Enter your email to receive a reset code.</p>


  <form
    onSubmit={(e) => {
      e.preventDefault()
      form.handleSubmit()
    }}
    className="space-y-4"
  >
    <form.Field
      name="email"
      validators={{
        onChange: ({ value }) => {
          if (!value) return 'Email is required'
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
            return 'Invalid email address'
        },
      }}
    >
      {(field) => (
        <div>
          <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            id={field.name}
            name={field.name}
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
            className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              field.state.meta.errors.length > 0
                ? 'border-red-400 focus:ring-red-400'
                : 'border-gray-300'
            }`}
            placeholder="Enter your email address"
          />
          {field.state.meta.errors.length > 0 && (
            <p className="mt-1 text-sm text-red-600">{String(field.state.meta.errors[0])}</p>
          )}
        </div>
      )}
    </form.Field>

    <button
      type="submit"
      disabled={requestOtpMutation.isPending}
      className="flex w-full items-center justify-center gap-2 rounded-md bg-gray-900 hover:bg-gray-950 py-2 text-white transition disabled:opacity-50"
    >
      {requestOtpMutation.isPending ? 'Sending...' : 'Send OTP'}
    </button>
  </form>
</div>


)
}

export default ForgotPassword
