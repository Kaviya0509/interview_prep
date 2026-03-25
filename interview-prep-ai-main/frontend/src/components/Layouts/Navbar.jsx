import React from 'react'
import { Link } from 'react-router-dom'
import { LuBrainCircuit } from 'react-icons/lu'
import ProfileInfoCard from '../Cards/ProfileInfoCard.jsx'

const Navbar = () => {
    return (
        <div className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-2xl border-b border-slate-100 shadow-[0_4px_30px_rgb(0,0,0,0.03)] transition-all">
            <div className="container mx-auto flex h-[72px] items-center justify-between px-3 sm:px-4 md:px-6 lg:px-8">

                {/* Logo / Brand */}
                <Link to="/dashboard" className="group flex items-center gap-2 sm:gap-2.5 relative">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-all duration-300 group-hover:-translate-y-0.5 shrink-0">
                        <LuBrainCircuit className="text-white text-lg sm:text-xl" />
                    </div>
                    <h2 className="text-[17px] sm:text-xl md:text-2xl font-extrabold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent tracking-tight transition-all duration-300">
                        InterviewPrep<span className="text-orange-500">AI</span>
                    </h2>
                </Link>

                {/* Right Section */}
                <div className="flex items-center gap-3 sm:gap-4 pr-1 sm:pr-2">

                    {/* Profile (no ring / border) */}
                    <div className="transition-transform duration-200 hover:scale-[1.03]">
                        <ProfileInfoCard />
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Navbar