import React, { useContext } from 'react'
import { UserContext } from '../../context/userContext.jsx'
import Navbar from './Navbar.jsx'

const DashboardLayout = ({ children }) => {

    const { user } = useContext(UserContext)

    return (
        <div className="min-h-screen relative bg-slate-50 overflow-hidden">
            {/* Stunning SaaS-style Hero Background Pattern */}
            <div 
                className="absolute top-0 left-0 right-0 h-[50vh] z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop")' }}
            >
                {/* Gradient fade out to blend perfectly with the rest of the page */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-slate-50/80 to-slate-50"></div>
            </div>

            <div className="relative z-10 flex flex-col min-h-screen">
                <Navbar />
                {user && <main className="flex-1 w-full">{children}</main>}
            </div>
        </div>
    )
}

export default DashboardLayout