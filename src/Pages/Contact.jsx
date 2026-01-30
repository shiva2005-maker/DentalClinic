import React, { useState } from 'react'

const Contact = () => {
  const [form,setForm] = useState({
    name:"",
    email:"",
    phone:"",
    message:""
  });

  const [error ,setErrors] = useState({})

  const changeHandler = (e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const validate = ()=>{
    let err = {}
    if (!form.name) err.name = "Name is required"
    if (!form.email) err.email = "Email is required"
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.name = "Invalid email"
    if (!form.phone) err.phone = "Phone number is required"

    setErrors(err);
    return Object.keys(err).length === 0;
  }
  const submitHandler = (e)=>{
    e.preventDefault();
    if(validate()){
      alert("Form Submitted")
    }    
    setForm({
      name:"",
      email:"",
      phone:"",
      message:""
    })
  }

  return (
    <>
      <section className="py-10 px-6" >
        <div className='max-w-6xl mx-auto py-6 '>
          <h1 className='text-3xl font-bold text-center mb-4 text-gray-800' >We would love to hear from you</h1>
        <div className='grid md:grid-cols-2 gap-10 mx-auto max-w-5xl   '>
          <form className='flex flex-col w-full bg-stone-100 py-10 px-8 rounded-lg text-gray-500 shadow hover:shadow-lg transition duration-300' >
            <input type="text" placeholder='Name' name='name' value={form.name} onChange={changeHandler} required 
            className='w-full bg-stone-200 rounded-lg mb-2 px-4 py-2 shadow'/>
            <input type="email" placeholder='Email' name='email' value={form.email} onChange={changeHandler} required 
            className='w-full bg-stone-200 rounded-lg mb-2 px-4 py-2 shadow'/>
            <input type="text" placeholder='Phone' name='phone' value={form.phone} onChange={changeHandler} required 
            className='w-full bg-stone-200 rounded-lg mb-2 px-4 py-2 shadow'/>
            <textarea placeholder='Your Message' name='message' value={form.message} onChange={changeHandler} required className='w-full bg-stone-200 h-30 rounded-lg mb-2 px-4 py-2 shadow'/>
            <input type="submit" name='Submit' className='bg-blue-600 hover:bg-blue-500 text-white   font-bold active:bg-blue:500 px-4 py-2 rounded-lg shadow-lg' />
          </form>
          <div className='bg-stone-100 shadow hover:shadow-lg py-10 px-8 rounded-lg transition duration-300 '>
            <p className='text-md text-gray-700 mb-2'>
            <strong className='font-bold text-2xl text-gray-500 mb-2'>Address:</strong>
            <br />
            B2/8,SBM Layout,Anthivadi,Hosur,Tamil Nadu 635109,india
            </p >
            <hr />
            <p className='text-md text-gray-700 my-4'>
              <strong className='font-bold text-2xl text-gray-500 my-2'>Email:</strong>
              <br />
              info@sakthidentalclinic.in
            </p>
            <hr />
            <p className='text-md text-gray-700 my-4'>
              <strong  className='font-bold text-2xl text-gray-500 my-2'>Phone:</strong>
              <br />
              +91 9862890897 / +91 9363298118
            </p>
            <hr />
            <p className='text-md text-gray-700 my-2'>
              <strong className='font-bold text-2xl text-gray-500 my-2'>Timings:</strong>
              <br />
              Sunday to Saturday: 9am to 7pm
            </p>
          </div>
        </div>
        </div>
      </section>
    </>
  )
}

export default Contact
