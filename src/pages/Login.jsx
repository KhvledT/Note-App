import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"; 
import { LoginApi } from '../APIs/Api';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../Contexts/AuthContext.jsx';
import { LoginSchema } from '../Schema/LoginShema.js';

export default function Login() {
  const navigate = useNavigate()
   const {setIsLoggedIn} = useContext(AuthContext)
   const [error, setError] = useState("")
   const [loading, setLoading] = useState(false)

   const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(LoginSchema),
   })
   


   async function submit(data){
    try {
      setLoading(true)
      const response = await LoginApi(data)
      if(response?.data?.msg === 'done'){
        localStorage.setItem('token', response?.data?.token)
        setIsLoggedIn(true)
        navigate('/')
      }
      else{
        setError(response)
        
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex justify-center items-center bg-gray-50 min-h-[calc(100vh-110px)]'>
      <form onSubmit={handleSubmit(submit)} className="mx-auto max-w-sm w-full rounded-2xl border border-gray-200 bg-white/90 p-6 shadow-md ring-1 ring-gray-100 backdrop-blur">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-600/10 text-green-700">
            <i className="fa-solid fa-right-to-bracket"></i>
          </div>
          <div>
            <h2 className="m-0 text-xl font-semibold text-gray-900">Welcome back</h2>
            <p className="m-0 text-xs text-gray-500">Sign in to continue</p>
          </div>
        </div>

        <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
            <i className="fa-regular fa-envelope"></i>
          </span>
          <input placeholder="you@example.com" type="email" {...register('email')} className="w-full rounded-lg border border-gray-300 bg-white/80 pl-10 pr-3 py-2 shadow-sm placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-200" />
        </div>
        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}

        <label className="mt-3 mb-1 block text-sm font-medium text-gray-700">Password</label>
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
            <i className="fa-solid fa-lock"></i>
          </span>
          <input placeholder="••••••••" type="password" {...register('password')} className="w-full rounded-lg border border-gray-300 bg-white/80 pl-10 pr-3 py-2 shadow-sm placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-200" />
        </div>
        {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}

        <button type="submit" disabled={loading} className={`mt-4 inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold text-white ${loading ? 'bg-green-500 cursor-not-allowed' : 'bg-green-700 hover:bg-green-800'}`}>{loading ? (<><i className="fa-solid fa-spinner fa-spin mr-2"></i>Logging in...</>) : 'Login'}</button>
        <p className="mt-3 text-center text-sm text-gray-600">No account? <Link to="/register" className="text-green-700 hover:underline">Create one</Link></p>
        { error && <p className='mt-3 rounded-lg border border-red-200 bg-red-50 p-2 text-center text-sm font-medium text-red-700'>{error}</p>}
      </form>
    </div>
  )
}