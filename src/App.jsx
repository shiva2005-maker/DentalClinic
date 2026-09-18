import {Routes,Route, useLocation} from 'react-router-dom'
import Navbar from './Components/Layout/Navbar'
import Footer from './Components/Layout/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import Treatments from './Pages/Treatments'
import FAQ from './Pages/FAQ'
import Contact from './Pages/Contact'
import Privacy from './Pages/Privacy'
import SEO from './Components/SEO'


const App = () => {
  const location = useLocation();
  const pageMeta = {
    '/': ['Compassionate Dental Care in Hosur', 'Explore family-focused dental care, treatments, patient stories, and appointment options at Sakthi Dental Clinic.'],
    '/about': ['About Our Dental Clinic', 'Learn about Sakthi Dental Clinic and the care experience we aim to provide for families in Hosur.'],
    '/treatments': ['Dental Treatments', 'Explore dental treatments and services available at Sakthi Dental Clinic.'],
    '/faq': ['Dental FAQs', 'Find answers to common questions about dental care and treatments.'],
    '/contact': ['Book a Dental Appointment', 'Contact Sakthi Dental Clinic to request an appointment or ask a question.'],
    '/privacy': ['Privacy Policy', 'Read the Sakthi Dental Clinic privacy policy.'],
  };
  const [title, description] = pageMeta[location.pathname] || ['Page Not Found', 'The requested page could not be found.'];
  return (
      <div className="min-h-screen flex flex-col">

        <SEO title={title} description={description} />

        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/treatments" element={<Treatments />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy/>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />

      </div>
  );
}

const NotFound = () => (
  <section className="mx-auto w-full max-w-4xl px-6 py-24 text-center">
    <p className="font-semibold text-blue-700">404</p>
    <h1 className="mt-3 text-4xl font-bold text-slate-900">This page is not available</h1>
    <p className="mx-auto mt-4 max-w-xl text-slate-600">The page may have moved, but our team is still here to help with your dental care.</p>
    <div className="mt-8 flex flex-wrap justify-center gap-3"><a href="/" className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">Back to home</a><a href="/contact#appointment" className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700">Book an appointment</a></div>
  </section>
);

export default App
