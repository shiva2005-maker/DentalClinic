import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isactive, setIsactive] = useState(false);
  return (
    <>
      <div className='text-white font-bold bg-blue-600 px-8 py-4 flex flex-row justify-between w-full'>
        <div className='' >
          <img src="/SDCLogo.png" alt="" className='mx-6 md:mx-10 h-8 object-contain' />
        </div>
        <div >
          <div className='flex flex-row justify-center space-x-4 hidden md:block mx-10'>

            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About us</NavLink>
            <NavLink to="/treatments">Treatments</NavLink>
            <NavLink to="/faq">FAQs</NavLink>
            <NavLink to="/contact">Contact</NavLink>

          </div>
          <div className='flex flex-col  justify-center space-x-4 block md:hidden mx-4 md:mx-10 transition-all duration-800 ease-in-out delay-700 '>
            <span className={`${isactive ? 'hidden' : 'block'} block md:hidden text-xl`} onClick={() => setIsactive(!isactive)}><i className="fa-solid fa-bars"></i></span>
            <span className={`${isactive ? 'block' : 'hidden'}  block md:hidden text-end text-xl `} onClick={() => setIsactive(!isactive)}><i className="fa-solid fa-xmark"></i></span>
            {isactive &&
              <div className='flex flex-col gap-4'>

                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About us</NavLink>
                <NavLink to="/treatments">Treatments</NavLink>
                <NavLink to="/faq">FAQs</NavLink>
                <NavLink to="/contact">Contact</NavLink>

              </div>}
          </div>
        </div>
      </div>

    </>
  )
}

export default Navbar

