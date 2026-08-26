import Header from '@/components/Header'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';

export const Route = createFileRoute('/y')({
  component: RouteComponent,
})

function RouteComponent() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    
    return <div><Header isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} /></div>
}
