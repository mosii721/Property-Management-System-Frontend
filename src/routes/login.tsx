import Header from '@/components/Header'
import Login from '@/components/Login'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';

export const Route = createFileRoute('/login')({
  component: RouteComponent,
})

function RouteComponent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return <div><Header isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} /><Login/></div>
}
