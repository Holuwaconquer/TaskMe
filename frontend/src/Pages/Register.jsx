import React from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Register = () => {

  const formik = useFormik({
    initialValues: {
      username: '',
      email: '',
      password: '',
    },
    onSubmit: (values) => {
      console.log(values)
      axios.post('http://localhost:5000/user/register', values)
      .then((res) =>{
        console.log('User registered successfully:', res);
        if(res.status === 201){
          alert('Registration successful! You can now log in.');
          window.location.href = '/login'
        }else{
          alert('Registration failed. Please try again.');
        }
      })
      .catch((err) =>{
        console.error('Error registering user:', err);
      });
    },

    validationSchema: Yup.object({
      username: Yup.string().min(3, 'Username must be at least 3 characters').required('Username is required'),
      email: Yup.string().email('Invalid email format').required('Email is required'),
      password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    })
  })


  return (
    <div style={{padding: '5%'}} className='w-full h-screen flex flex-col items-center justify-center'>
      <div style={{padding: '30px'}} className='md:w-2/4 w-full flex flex-col rounded-[4px] bg-white shadow-md'>
        <form className='w-full flex flex-col gap-4' action="" onSubmit={formik.handleSubmit}>
          <div className='w-full flex flex-col gap-2'>
            <label className='text-[16px] font-[500]' htmlFor="email">Username</label>
            <input 
              className='w-full border-[1px] border-gray-300 rounded-[4px] p-2 outline-none'
              type="text"
              id="username"
              name="username"
              onChange={formik.handleChange}
              value={formik.values.username}
            />
            <small className='text-red-500'>{formik.errors.username && formik.touched.username}</small>
          </div>
          <div className='w-full flex flex-col gap-2'>
            <label className='text-[16px] font-[500]' htmlFor="email">Email</label>
            <input 
              className='w-full border-[1px] border-gray-300 rounded-[4px] p-2 outline-none'
              type="email"
              id="email"
              name="email"
              onChange={formik.handleChange}
              value={formik.values.email}
            />
            <small className='text-red-500'>{formik.errors.email && formik.touched.email}</small>
          </div>
          <div className='w-full flex flex-col gap-2'>
            <label className='text-[16px] font-[500]' htmlFor="password">Password</label>
            <input 
              className='w-full border-[1px] border-gray-300 rounded-[4px] p-2 outline-none'
              type="password"
              id="password"
              name="password"
              onChange={formik.handleChange}
              value={formik.values.password}
            />
            <small className='text-red-500'>{formik.errors.password && formik.touched.password}</small>
          </div>
          <div>
            <button 
              className={`w-full ${formik.dirty && formik.isValid ? 'bg-blue-600 cursor-pointer hover:bg-blue-700' : 'bg-blue-300 cursor-not-allowed'} text-white p-2 rounded-[4px] transition-all duration-300`}
              type="submit"
              disabled={!(formik.dirty && formik.isValid)}
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Register