import { useForm } from '@tanstack/react-form'
import { toast } from 'sonner'
import { useNavigate, useSearch } from '@tanstack/react-router'
import React from 'react'
import { LockKeyhole } from 'lucide-react'
import { useVerifyOtpAndUpdatePassword } from '@/hooks/loginHook'


function ResetPassword() {
const navigate = useNavigate()
const search = useSearch({ from: '/resetPassword' }) as { email: string }
const email = search?.email || ''
const verifyOtpMutation = useVerifyOtpAndUpdatePassword()

const form = useForm({
defaultValues: { otp: '', newPassword: '' },
onSubmit: async ({ value }) => {
try {
await verifyOtpMutation.mutateAsync({
email,
otp: value.otp,
newPassword: value.newPassword,
})
toast.success('Password changed successfully')
navigate({ to: '/login', replace: true })
} catch (error: any) {
console.error('Error resetting password:', error)
toast.error(error.message || 'Failed to reset password')
}
},
})

return ( <div className="max-w-lg mx-auto p-8 bg-white shadow-xl rounded-2xl mt-[12rem] border border-gray-100"> <div className="flex justify-center mb-2"> <LockKeyhole className="w-12 h-12 text-gray-800" /> </div> <h2 className="text-3xl font-bold text-blue-700 text-center tracking-tight">Reset Password</h2> <p className="text-gray-600 text-center mb-6">Enter the OTP sent to your email and your new password.</p>

  <form
    onSubmit={(e) => {
      e.preventDefault()
      form.handleSubmit()
    }}
    className="space-y-4"
  >
    <form.Field
      name="otp"
      validators={{
        onChange: ({ value }) => {
          if (!value) return 'OTP is required'
          if (!/^[0-9]{6}$/.test(value)) return 'OTP must be 6 digits'
        },
      }}
    >
      {(field) => (
        <div>
          <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">
            OTP Code
          </label>
          <input
            type="text"
            id={field.name}
            name={field.name}
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
            className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              field.state.meta.errors.length > 0
                ? 'border-red-400 focus:ring-red-400'
                : 'border-gray-300'
            }`}
            placeholder="Enter the 6-digit OTP"
          />
          {field.state.meta.errors.length > 0 && (
            <p className="mt-1 text-sm text-red-600">{String(field.state.meta.errors[0])}</p>
          )}
        </div>
      )}
    </form.Field>

    <form.Field
      name="newPassword"
      validators={{
        onChange: ({ value }) => {
          if (!value) return 'Password is required'
          if (value.length < 6) return 'Password must be at least 6 characters long'
        },
      }}
    >
      {(field) => (
        <div>
          <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">
            New Password
          </label>
          <input
            type="password"
            id={field.name}
            name={field.name}
            value={field.state.value}
            onChange={(e) => field.handleChange(e.target.value)}
            className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              field.state.meta.errors.length > 0
                ? 'border-red-400 focus:ring-red-400'
                : 'border-gray-300'
            }`}
            placeholder="Enter your new password"
          />
          {field.state.meta.errors.length > 0 && (
            <p className="mt-1 text-sm text-red-600">{String(field.state.meta.errors[0])}</p>
          )}
        </div>
      )}
    </form.Field>

    <button
      type="submit"
      disabled={verifyOtpMutation.isPending}
      className="flex w-full items-center justify-center gap-2 rounded-md bg-gray-900 hover:bg-gray-950 py-2 text-white transition disabled:opacity-50"
    >
      {verifyOtpMutation.isPending ? 'Updating...' : 'Update Password'}
    </button>
  </form>
</div>

)
}

export default ResetPassword
