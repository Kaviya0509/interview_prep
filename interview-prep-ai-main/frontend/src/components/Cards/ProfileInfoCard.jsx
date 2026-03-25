import React, { useContext } from 'react'
import { UserContext } from '../../context/userContext'
import { useNavigate } from 'react-router-dom'
import { getInitials } from '../../utils/helper'


const ProfileInfoCard = () => {

    const { user, clearUser } = useContext(UserContext)
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.clear()
        clearUser()
        navigate("/")
    }

    return (
        user && (
            <div className='flex items-center gap-2 sm:gap-3'>
                {user.profileImageUrl ? (
                    <img
                        src={user.profileImageUrl}
                        alt="profile"
                        className='w-10 h-10 sm:w-11 sm:h-11 bg-gray-300 rounded-full object-cover shadow-[0_2px_10px_rgb(0,0,0,0.06)]'
                    />
                ) : (
                    <div className='w-10 h-10 sm:w-11 sm:h-11 bg-slate-200 text-slate-700 font-semibold flex items-center justify-center rounded-full shadow-[0_2px_10px_rgb(0,0,0,0.06)] shrink-0'>
                        {getInitials(user.name)}
                    </div>
                )}
                <div className='flex flex-col items-start'>
                    <div className='text-[13px] sm:text-[15px] text-slate-800 font-bold leading-tight max-w-[110px] sm:max-w-[200px] truncate'>
                        {user.name || ""}
                    </div>

                    <button className='text-amber-600 text-[11px] sm:text-sm font-semibold cursor-pointer hover:underline' onClick={handleLogout}>
                        Log Out
                    </button>

                </div>
            </div>
        )
    )
}

export default ProfileInfoCard