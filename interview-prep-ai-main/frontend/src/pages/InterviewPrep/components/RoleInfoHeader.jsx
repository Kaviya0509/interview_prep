import React from 'react'

const RoleInfoHeader = ({ role, topicsToFocus, experience, questions, description, lastUpdated, onStartMockInterview }) => {
    return (
        <div className='bg-white relative px-4 sm:px-6 md:px-10 lg:px-16 shadow-lg'>
            <div className='container mx-auto px-10 md:px-0'>
                <div className='h-50 flex flex-col justify-center relative z-10 py-8'>
                    <div className='flex items-start'>
                        <div className='grow w-full'>
                            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 sm:gap-6'>
                                <div className="w-full sm:flex-1">
                                    <h2 className='text-2xl font-bold'>{role}</h2>
                                    <p className='text-sm text-medium text-gray-900 mt-1 w-full max-w-3xl line-clamp-3'>
                                        {topicsToFocus}
                                    </p>
                                </div>
                                <div className="w-full sm:w-auto flex shrink-0 justify-start sm:justify-end">
                                    {onStartMockInterview && (
                                        <button 
                                            onClick={onStartMockInterview}
                                            className='flex items-center justify-center w-full sm:w-auto gap-2 text-sm text-white font-medium bg-gradient-to-r from-orange-500 to-amber-600 px-6 py-3 sm:py-2.5 rounded-full cursor-pointer hover:shadow-lg shadow-orange-300 transition-all transform hover:-translate-y-0.5'
                                        >
                                            Start Live Mock Interview
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-wrap items-center gap-2 sm:gap-3 mt-5 sm:mt-4'>
                        <div className='text-[10px] sm:text-xs font-bold text-white bg-slate-800 px-3 py-1.5 rounded-full shadow-sm'>
                            Experience: {experience} {experience == 1 ? "Year" : "Years"}
                        </div>

                        <div className='text-[10px] sm:text-xs font-bold text-white bg-slate-800 px-3 py-1.5 rounded-full shadow-sm'>
                            {questions} Q&A
                        </div>

                        <div className='text-[10px] sm:text-xs font-bold text-white bg-slate-800 px-3 py-1.5 rounded-full shadow-sm'>
                            Last Updated: {lastUpdated}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RoleInfoHeader