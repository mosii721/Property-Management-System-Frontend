import Header from '@/components/Header'
import { authActions, authStore } from '@/store/authStore'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/dashboard')({
  beforeLoad:({location}) => {
    authActions.initializeUser()
    const isVerified = authStore.state.isVerified
    if(!isVerified){
      throw redirect({
        to: '/login',
        search:{
          redirect:location.href
        }
      })
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <main
        className={`flex-1 transition-all duration-300 ${
          isSidebarOpen ? "ml-80" : "ml-0"
        }`}
      >
        <Outlet />
      </main>
    </div>
  )
}
