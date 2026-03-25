import React, { useContext, useState, useEffect } from 'react'
import { APP_FEATURES } from "../utils/data.js"
import { useNavigate } from 'react-router-dom'
import { LuSparkles, LuMenu, LuX, LuArrowRight } from "react-icons/lu"
import Model from '../components/Model.jsx'
import Login from "../pages/Auth/Login.jsx"
import SignUp from "../pages/Auth/SignUp.jsx"
import { UserContext } from '../context/userContext.jsx'
import ProfileInfoCard from '../components/Cards/ProfileInfoCard.jsx'

const LandingPage = () => {
    const { user } = useContext(UserContext)
    const navigate = useNavigate()

    const [openAuthModel, setOpenAuthModel] = useState(false)
    const [currentPage, setCurrentPage] = useState("login")
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleCTA = () => {
        if (!user) {
            setOpenAuthModel(true)
        } else {
            navigate("/dashboard")
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-orange-100 selection:text-orange-900 overflow-hidden relative">

            {/* Dashboard Style Background Image Pattern */}
            <div
                className="absolute top-0 left-0 right-0 h-[70vh] z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop")' }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-slate-50/80 to-slate-50"></div>
            </div>

            {/* HEADER */}
            <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm border-slate-200/50 py-3' : 'bg-transparent py-5'}`}>
                <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
                            <LuSparkles className="text-white text-xl" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900">
                            PrepAI
                        </span>
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        {user ? (
                            <ProfileInfoCard />
                        ) : (
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => {
                                        setCurrentPage("login")
                                        setOpenAuthModel(true)
                                    }}
                                    className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                                >
                                    Log in
                                </button>
                                <button
                                    onClick={() => {
                                        setCurrentPage("signup")
                                        setOpenAuthModel(true)
                                    }}
                                    className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-full shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    Sign Up
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-slate-600 hover:text-slate-900 p-2"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <LuX className="text-2xl" /> : <LuMenu className="text-2xl" />}
                    </button>
                </div>
            </header>

            {/* MOBILE MENU */}
            <div className={`fixed inset-0 bg-white/95 backdrop-blur-xl z-40 transition-transform duration-300 md:hidden flex flex-col pt-24 px-6 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col gap-4">
                    {user ? (
                        <div onClick={() => setIsMenuOpen(false)}>
                            <ProfileInfoCard />
                        </div>
                    ) : (
                        <>
                            <button
                                onClick={() => {
                                    setCurrentPage("login")
                                    setOpenAuthModel(true)
                                    setIsMenuOpen(false)
                                }}
                                className="w-full py-4 text-center font-semibold text-slate-700 bg-slate-100 rounded-2xl active:bg-slate-200 transition-colors"
                            >
                                Log in
                            </button>
                            <button
                                onClick={() => {
                                    setCurrentPage("signup")
                                    setOpenAuthModel(true)
                                    setIsMenuOpen(false)
                                }}
                                className="w-full py-4 text-center font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-600 rounded-2xl active:opacity-90 shadow-xl shadow-orange-500/20 transition-all"
                            >
                                Get Started for Free
                            </button>
                        </>
                    )}
                </div>
            </div>

            {/* HERO SECTION */}
            <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center">
                    <div className="animate-fade-in inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 border border-orange-100 text-orange-700 font-medium text-sm mb-8 hover:bg-orange-100 transition-colors cursor-pointer group">
                        <LuSparkles className="text-orange-500 group-hover:rotate-12 transition-transform" />
                        <span>AI-Powered Interview Coach 2.0 is live</span>
                        <LuArrowRight className="text-orange-400 group-hover:translate-x-1 transition-transform" />
                    </div>

                    <h1 className="animate-slide-up text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 max-w-5xl mx-auto leading-tight">
                        Ace your next interview with an <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-600">expert AI coach</span>
                    </h1>

                    <p className="animate-slide-up animation-delay-150 text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Simulate real-world interviews, receive instant actionable feedback, and master your technical and behavioral skills—all tailored to your target role.
                    </p>

                    <div className="animate-slide-up animation-delay-300 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={handleCTA}
                            className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white font-semibold rounded-full shadow-lg hover:shadow-2xl hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            Start Practicing Now <LuArrowRight />
                        </button>
                    </div>

                    {/* Dashboard Preview mockup */}
                    <div className="mt-16 sm:mt-24 relative max-w-5xl mx-auto animate-fade-in animation-delay-500">
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-50 to-transparent z-20 h-40 pointer-events-none" />
                        <div className="rounded-2xl border border-slate-200/50 bg-white shadow-2xl overflow-hidden relative z-0 transform transition-transform hover:scale-[1.01] duration-500">
                            {/* Browser bar */}
                            <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-amber-400" />
                                <div className="w-3 h-3 rounded-full bg-green-400" />
                            </div>
                            {/* Content mockup */}
                            <div className="bg-slate-50 p-6 md:p-8 text-left h-[400px] scroll-mt-24">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-bold text-slate-800">Your Sessions</h3>
                                    <div className="px-5 py-2 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-full text-sm font-semibold shadow-md inline-block" onClick={handleCTA}>
                                        + Create New
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="w-12 h-12 rounded-xl bg-orange-100/50 text-orange-600 flex items-center justify-center mb-4 border border-orange-100">
                                            <LuSparkles className="text-xl" />
                                        </div>
                                        <h4 className="font-bold text-slate-800 text-lg">Frontend Developer</h4>
                                        <p className="text-sm text-slate-500 mt-1">Experience: 3 Years</p>
                                        <div className="mt-5 pt-4 border-t border-slate-50 flex justify-between items-center text-xs text-slate-500 font-medium">
                                            <span className="bg-slate-100 px-2 py-1 rounded">React, Next.js</span>
                                            <span>10 Questions</span>
                                        </div>
                                    </div>
                                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 border border-blue-100">
                                            <LuSparkles className="text-xl" />
                                        </div>
                                        <h4 className="font-bold text-slate-800 text-lg">Backend Engineer</h4>
                                        <p className="text-sm text-slate-500 mt-1">Experience: 5 Years</p>
                                        <div className="mt-5 pt-4 border-t border-slate-50 flex justify-between items-center text-xs text-slate-500 font-medium">
                                            <span className="bg-slate-100 px-2 py-1 rounded">Node.js, AWS</span>
                                            <span>15 Questions</span>
                                        </div>
                                    </div>
                                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow hidden md:block">
                                        <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 border border-purple-100">
                                            <LuSparkles className="text-xl" />
                                        </div>
                                        <h4 className="font-bold text-slate-800 text-lg">Full Stack Dev</h4>
                                        <p className="text-sm text-slate-500 mt-1">Experience: 2 Years</p>
                                        <div className="mt-5 pt-4 border-t border-slate-50 flex justify-between items-center text-xs text-slate-500 font-medium">
                                            <span className="bg-slate-100 px-2 py-1 rounded">MERN Stack</span>
                                            <span>8 Questions</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FEATURES SECTION */}
            <div className="py-24 bg-white relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-sm font-semibold text-orange-600 tracking-wide uppercase mb-3">Professional toolkit</h2>
                        <p className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                            Everything you need to land the offer
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {APP_FEATURES.map((feature, idx) => (
                            <div
                                key={idx}
                                className="group p-8 rounded-3xl bg-slate-50/50 border border-slate-100 hover:bg-white hover:shadow-xl hover:border-orange-200 transition-all duration-300"
                            >
                                <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <LuSparkles className="text-2xl" />
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* HOW IT WORKS SECTION */}
            <div className="py-24 bg-slate-50/50 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-6">
                                Prepare systematically, perform confidently.
                            </h2>
                            <p className="text-lg text-slate-600 mb-10">
                                Our AI simulates the exact conditions of a modern technical or behavioral interview, giving you a safe space to fail and improve.
                            </p>

                            <div className="space-y-8">
                                {[
                                    { title: "Define your role", desc: "Select your target role, experience level, and key focus areas like React, System Design, or Leadership." },
                                    { title: "Answer realistic questions", desc: "Speak or type your answers to context-aware questions dynamically generated by our AI." },
                                    { title: "Get actionable feedback", desc: "Receive immediate breakdown of your answer's strengths, weaknesses, and ideal structuring." }
                                ].map((step, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="shrink-0 w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
                                            {i + 1}
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-semibold text-slate-900 mb-1">{step.title}</h4>
                                            <p className="text-slate-600">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Interactive UI Illustration */}
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-orange-400 to-amber-500 rounded-3xl transform rotate-3 scale-105 opacity-10 blur-xl"></div>
                            <div className="relative bg-white border border-slate-200 p-8 rounded-3xl shadow-xl">
                                <div className="space-y-4">
                                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 w-3/4">
                                        <div className="text-xs text-slate-400 font-medium mb-1">Interviewer (AI)</div>
                                        <div className="text-sm text-slate-700 font-medium">Can you explain how you would optimize a React application's performance?</div>
                                    </div>
                                    <div className="p-4 bg-orange-50 rounded-xl border border-orange-100 w-3/4 ml-auto">
                                        <div className="text-xs text-orange-400 font-medium mb-1">Your Answer</div>
                                        <div className="text-sm text-orange-900">I would use React.memo, useMemo, and useCallback to prevent unnecessary re-renders. Also code-splitting with React.lazy...</div>
                                    </div>
                                    <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 w-full mt-6">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                            <div className="text-xs text-emerald-600 font-bold uppercase tracking-wider">Feedback</div>
                                        </div>
                                        <div className="text-sm text-emerald-900">Great start! Next time, also mention virtualizing long lists and optimizing context usage to show deeper architectural understanding.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA SECTION */}
            <div className="py-24 relative overflow-hidden z-10">
                <div className="absolute inset-0 bg-slate-900" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/20 rounded-full blur-[100px]" />

                <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                        Don't let your dream job slip away.
                    </h2>
                    <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
                        Join thousands of developers who have leveled up their interview skills and landed offers at top tech companies.
                    </p>
                    <button
                        onClick={handleCTA}
                        className="px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-full shadow-xl shadow-orange-500/20 hover:shadow-2xl hover:scale-105 transition-all duration-300"
                    >
                        Start Your First Mock Interview
                    </button>
                    <p className="mt-6 text-sm text-slate-400">No credit card required. Free tier available.</p>
                </div>
            </div>

            {/* FOOTER */}
            <footer className="bg-white py-12 border-t border-slate-100 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
                            <LuSparkles className="text-white text-xs" />
                        </div>
                        <span className="font-semibold text-slate-900">PrepAI</span>
                    </div>
                    <div className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} Interview Prep AI. All rights reserved.
                    </div>
                    <div className="flex gap-6 text-sm font-medium text-slate-500">
                        <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
                        <a href="#" className="hover:text-slate-900 transition-colors">Contact</a>
                    </div>
                </div>
            </footer>

            {/* AUTH MODAL */}
            <Model
                isOpen={openAuthModel}
                onClose={() => {
                    setOpenAuthModel(false)
                    setCurrentPage("login")
                }}
                hideHeader
            >
                <div className="p-2">
                    {currentPage === "login" && (
                        <Login setCurrentPage={setCurrentPage} />
                    )}
                    {currentPage === "signup" && (
                        <SignUp setCurrentPage={setCurrentPage} />
                    )}
                </div>
            </Model>
        </div>
    )
}

export default LandingPage