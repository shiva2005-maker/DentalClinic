import { useState } from 'react'
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isActive, setIsActive] = useState(false);
  const links = [['/', 'Home'], ['/about', 'About us'], ['/treatments', 'Treatments'], ['/faq', 'FAQs'], ['/contact', 'Contact']];
  const linkClass = ({ isActive: active }) => `transition hover:text-blue-100 ${active ? 'text-white underline underline-offset-4' : 'text-blue-100/90'}`;
  return (
    <>
      <div className='text-white font-bold bg-blue-600 px-8 py-4 flex flex-row justify-between w-full'>
        <div className='' >
          <img src="/SDCLogo.png" alt="" className='mx-6 md:mx-10 h-8 object-contain' />
        </div>
        <div >
          <div className='hidden md:flex flex-row justify-center gap-5 mx-10 items-center'>
            {links.map(([to, label]) => <NavLink key={to} to={to} className={linkClass}>{label}</NavLink>)}
          </div>
          <div className='md:hidden mx-4'>
            <button type="button" aria-label={isActive ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isActive} aria-controls="mobile-navigation" onClick={() => setIsActive((current) => !current)} className="rounded p-2 text-xl focus:outline-none focus:ring-2 focus:ring-white"><i className={`fa-solid ${isActive ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true"></i></button>
            {isActive && <nav id="mobile-navigation" className="absolute left-0 right-0 top-[72px] z-20 bg-blue-700 px-8 py-5 shadow-lg"><div className="flex flex-col gap-4">{links.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setIsActive(false)} className={linkClass}>{label}</NavLink>)}</div></nav>}
          </div>
        </div>
      </div>

    </>
  )
}

export default Navbar

