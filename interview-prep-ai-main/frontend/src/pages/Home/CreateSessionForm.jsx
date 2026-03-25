import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from "../../components/Inputs/Input.jsx"
// import SpinnerLoader from '../../components/Loader/SpinnerLoader.jsx'
import axiosInstance from '../../utils/axiosInstance.js'
import { API_PATHS } from '../../utils/apiPaths.js'

const CreateSessionForm = () => {

    const [formData, setFormData] = useState({
        role: "",
        experience: "",
        topicsToFocus: "",
        description: ""
    })

    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)

    const navigate = useNavigate()

    const handleChange = (key, value) => {
        setFormData((prevData) => ({
            ...prevData,
            [key]: value,
        }))
    }

    const handleCreateSession = async (e) => {
        e.preventDefault()

        const { role, experience, topicsToFocus } = formData

        if (!role || !experience || !topicsToFocus) {
            setError("Please Fill all the Required Feilds.")
            return
        }

        setError("")
        setIsLoading(true)

        try {
            // call AI API to generate questions
            const aiResponse = await axiosInstance.post(
                API_PATHS.AI.GENERATE_QUESTIONS,
                {
                    role,
                    experience,
                    topicsToFocus,
                    numberOfQuestions: 10
                }
            )

            // should be array like [{question, answer}, ...]
            const generatedQuestions = aiResponse.data

            const response = await axiosInstance.post(API_PATHS.SESSION.CREATE, {
                ...formData,
                questions: generatedQuestions,
            })

            if (response.data?.session?._id) {
                navigate(`/interview-prep/${response.data?.session?._id}`)
            }

        } catch (error) {
            if (error.response && error.response.data.message) {
                setError(error.response.data.message)
            } else {
                setError("Something Went Wrong. Please Try Again.")
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className='w-[90vw] md:w-[35vw] p-4 sm:p-7 flex flex-col justify-center min-h-[400px]'>
            {isLoading ? (
                /* Premium AI Loading State */
                <div className="flex flex-col items-center justify-center py-10 space-y-8 animate-fade-in">
                    <div className="relative w-24 h-24 flex items-center justify-center">
                        {/* Outer Glow Ring */}
                        <div className="absolute inset-0 border-4 border-orange-100/50 rounded-full animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                        {/* Inner Spin Ring */}
                        <div className="absolute inset-2 border-4 border-orange-500/80 rounded-full border-t-transparent animate-spin"></div>
                        {/* Core AI Orb */}
                        <div className="absolute inset-6 bg-gradient-to-br from-orange-400 to-amber-600 rounded-full animate-pulse shadow-[0_0_30px_rgba(249,115,22,0.6)] flex items-center justify-center">
                            <span className="text-white text-xl font-black">AI</span>
                        </div>
                    </div>
                    <div className="text-center space-y-3">
                        <h3 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600 tracking-tight">
                            Crafting Your Interview...
                        </h3>
                        <p className="text-sm text-slate-500 max-w-[280px] mx-auto leading-relaxed font-medium">
                            Our AI is analyzing your role and experience to generate highly targeted questions. This takes a moment.
                        </p>
                    </div>
                </div>
            ) : (
                /* Create Session Form */
                <div className="animate-fade-in">
                    <h3 className='text-xl font-bold text-slate-900 tracking-tight'>
                        Start a New Interview
                    </h3>
                    <p className='text-xs sm:text-sm text-slate-600 mt-1.5 mb-5 font-medium'>
                        Provide details about the role to unlock tailored AI questions!
                    </p>

                    <form onSubmit={handleCreateSession} className='flex flex-col gap-4'>

                        <Input
                            value={formData.role}
                            onChange={({ target }) => handleChange("role", target.value)}
                            label="Target Role"
                            placeholder="e.g., Frontend Developer, UI/UX Designer"
                            type="text"
                        />

                        <Input
                            value={formData.experience}
                            onChange={({ target }) => handleChange("experience", target.value)}
                            label="Years of Experience"
                            placeholder="e.g., 3"
                            type="number"
                        />

                        <Input
                            value={formData.topicsToFocus}
                            onChange={({ target }) => handleChange("topicsToFocus", target.value)}
                            label="Topics to Focus on"
                            placeholder="Comma-separated (e.g., React, Node.js)"
                            type="text"
                        />

                        <Input
                            value={formData.description}
                            onChange={({ target }) => handleChange("description", target.value)}
                            label="Additional Notes (Optional)"
                            placeholder="Any specific goals or areas to test"
                            type="text"
                        />

                        {error && <p className='text-red-500 text-xs font-semibold mt-1 bg-red-50 p-2 rounded-md'>{error}</p>}

                        <button
                            type='submit'
                            className='w-full mt-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold py-3.5 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
                            disabled={isLoading}
                        >
                            Generate Questions
                        </button>

                    </form>
                </div>
            )}
        </div>
    )
}

export default CreateSessionForm