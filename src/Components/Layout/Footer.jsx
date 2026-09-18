import { NavLink } from 'react-router-dom';
import clinic from '../../config/clinic';


const Footer = () => {
  return (
    <footer className="bg-gray-100 px-6 pt-14 pb-6">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-gray-700 text-center">

        
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Contact</h4>
            <p>{clinic.address}</p>
          <p className="mt-1"><a href={`mailto:${clinic.email}`} className="hover:text-blue-600">{clinic.email}</a></p>
          <p className="mt-1">{clinic.phones.join(' / ')}</p>
        </div>

        
        <div className='flex flex-col'>
          <h4 className="font-semibold text-gray-900 mb-3">Quick Links</h4>
          <NavLink to="/" className="hover:text-blue-600 cursor-pointer" >Home</NavLink>
          <NavLink to="/about" className="hover:text-blue-600 cursor-pointer">About</NavLink>
          <NavLink to="/treatments" className="hover:text-blue-600 cursor-pointer">Treatments</NavLink>
          <NavLink to="/faq" className="hover:text-blue-600 cursor-pointer">Faqs</NavLink>
          <NavLink to="/privacy" className="hover:text-blue-600 cursor-pointer">Privacy Policy</NavLink>
        </div>

        
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Key Treatments</h4>
          <p>Teeth Cleaning</p>
          <p>Tooth Filling</p>
          <p>Dental Implants</p>
          <p>Braces</p>
        </div>

      
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Follow Us</h4>
          <div className="flex flex-row justify-center gap-2">
            
          <span className="text-sm text-gray-500">Social links to be configured</span>
          </div>
        </div>

      </div>

      <p className="text-center text-sm text-gray-500 mt-12">
        © 2026 Sakthi Dental Clinic. All rights reserved.
      </p>

    </footer>
  );
};

export default Footer;  