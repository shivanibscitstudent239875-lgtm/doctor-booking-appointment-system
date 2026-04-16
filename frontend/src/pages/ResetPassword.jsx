import React, { useState, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'

const ResetPassword = () => {
    const { token } = useParams()
    const navigate = useNavigate()
    const [password, setPassword] = useState('')
    const { backendUrl } = useContext(AppContext)

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        try {
            const { data } = await axios.post(backendUrl + `/api/user/reset-password/${token}`, { password })
            if (data.success) {
                toast.success(data.message)
                navigate('/login')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    return (
        <div className='min-h-[80vh] flex items-center justify-center'>
            <form onSubmit={onSubmitHandler} className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
                <p className='text-2xl font-semibold text-primary'>Reset Password</p>
                <p className='text-gray-500'>Please enter your new secure password.</p>
                <div className='w-full'>
                    <p>New Password</p>
                    <input 
                        className='border border-zinc-300 rounded w-full p-2 mt-1 outline-primary' 
                        type="password" 
                        placeholder='Enter new password'
                        onChange={(e) => setPassword(e.target.value)} 
                        value={password} 
                        required 
                    />
                </div>
                <button type='submit' className='bg-primary text-white w-full py-2 rounded-md text-base hover:scale-[1.02] transition-all'>
                    Update Password
                </button>
            </form>
        </div>
    )
}

export default ResetPassword