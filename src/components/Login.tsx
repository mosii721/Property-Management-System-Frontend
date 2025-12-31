import { useLoginHook } from '@/hooks/loginHook'
import { useForm } from '@tanstack/react-form'
import { Link } from '@tanstack/react-router'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { CircleUserRound } from 'lucide-react'
import React from 'react'
import { toast } from 'sonner'

function Login() {
    const navigate = useNavigate()
    const search = useSearch({from:'/login'}) as {redirect:string}
    const redirectOption = search?.redirect ?? '/dashboard'
    const mutate = useLoginHook()
    const form = useForm({
        defaultValues:{
            email:'',
            password:'',
        },
        onSubmit: async ({ value }) => {
            try{
                await mutate.mutateAsync(value)
                toast.success('Login successful')
                navigate({to: redirectOption,replace:true})
            } catch (error){
                console.error('Error logging in:', error)
                toast.error('Login  failed')
            }
        }
    })
  return (
    <div className="max-w-lg mx-auto  p-8 bg-white shadow-xl rounded-2xl  mt-[12rem] border border-gray-100">
            <div className="flex justify-center mb-2"> <CircleUserRound className="w-12 h-12 text-gray-800" /></div>
            <h2 className="text-3xl font-bold  text-blue-700 text-center tracking-tight"> Login</h2>
            <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center tracking-tight">Welcome back</h2>
            <form onSubmit={(e) => { e.preventDefault()
                    form.handleSubmit()
                }} className="space-y-4">

            {/* Email Field */}
            <form.Field
                name="email"
                validators={{
                    onChange: ({ value }) =>{ if(!value) return 'Email is required'
                    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email address'},
                }}>
                {(field) => (
                    <div>
                        <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Email Address</label>
                        <input type="email" id={field.name} name={field.name} value={field.state.value}
                            onChange={(e) => field.handleChange(e.target.value)}
                            className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${field.state.meta.errors.length > 0
                            ? 'border-red-400 focus:ring-red-400'
                                : 'border-gray-300'
                            }`} placeholder="Enter your email address"/>
                        {field.state.meta.errors.length > 0 && (
                            <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])} </p>
                        )}
                    </div>
                )} 
                </form.Field>

            {/* Password Field */}
            <form.Field
                name="password"
                validators={{
                    onChange: ({ value }) => {
                        if (!value) return 'Password is required'
                        if(value.length <6) return 'Password must be at least 6 characters long'
                    },
                }}>
                {(field) => (
                    <div>
                        <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1"> Password</label>
                        <input type="password" id={field.name} name={field.name} value={field.state.value} onBlur={field.handleBlur}
                            onChange={(e) => field.handleChange(e.target.value)}
                            className={`w-full px-4 py-2 rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${field.state.meta.errors.length > 0
                            ? 'border-red-400 focus:ring-red-400'
                                : 'border-gray-300'
                            }`} placeholder="Enter your password" />
                        {field.state.meta.errors.length > 0 && (
                            <p className="mt-1 text-sm text-red-600"> {String(field.state.meta.errors[0])}</p>
                        )}
                    </div>
                )}
            </form.Field>

        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-md bg-gray-900 hover:bg-gray-950 py-2 text-white  transition" >Login</button>
        <p className="text-center text-sm text-gray-600"> Don’t have an account?{' '}
        <Link to="/forgotPassword" className="text-blue-600 hover:underline"> Forgot Password</Link> </p>
            </form>
        </div>
  )
}

export default Login