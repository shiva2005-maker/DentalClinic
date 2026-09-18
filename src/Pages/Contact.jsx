import AppointmentForm from '../Components/AppointmentForm';
import clinic from '../config/clinic';

const Contact = () => {
  const phone = clinic.phones[0];
  const whatsappUrl = import.meta.env.VITE_WHATSAPP_NUMBER ? `https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello, I would like to request a dental appointment.')}` : '';
  const days = Object.entries(clinic.hours);
  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());
  const todayHours = clinic.hours[today];
  const current = new Date();
  const minutes = current.getHours() * 60 + current.getMinutes();
  const isOpen = todayHours && minutes >= Number(todayHours.open.slice(0, 2)) * 60 + Number(todayHours.open.slice(3)) && minutes < Number(todayHours.close.slice(0, 2)) * 60 + Number(todayHours.close.slice(3));

  return <section className="bg-slate-50 px-6 py-16">
    <div className="mx-auto max-w-6xl">
      <div className="mb-12 text-center"><p className="font-semibold uppercase tracking-widest text-blue-700">Contact the clinic</p><h1 className="mt-3 text-4xl font-bold text-slate-900">Let’s plan your next visit</h1><p className="mx-auto mt-4 max-w-2xl text-slate-600">Request an appointment online, call the clinic, or use WhatsApp for a faster conversation.</p></div>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-8"><h2 className="mb-6 text-2xl font-bold text-slate-900">Request an appointment</h2><AppointmentForm /></div>
        <aside className="space-y-5">
          <div className="rounded-2xl bg-blue-700 p-7 text-white"><h2 className="text-xl font-bold">Talk to the clinic</h2><p className="mt-2 text-blue-100">For urgent questions, use the phone number below. This website does not provide medical advice.</p><div className="mt-6 flex flex-wrap gap-3"><a href={`tel:${phone.replace(/\s/g, '')}`} className="rounded-lg bg-white px-4 py-3 font-semibold text-blue-800">Call now</a>{whatsappUrl ? <a href={whatsappUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-blue-300 px-4 py-3 font-semibold">WhatsApp appointment</a> : <span className="rounded-lg border border-blue-300 px-4 py-3 text-sm">WhatsApp number to be configured</span>}</div></div>
          <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100"><h2 className="text-xl font-bold text-slate-900">Clinic hours <span className={`ml-2 inline-flex rounded-full px-2 py-1 text-xs ${isOpen ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>{isOpen ? 'Open now' : 'Closed now'}</span></h2><div className="mt-4 space-y-2 text-sm text-slate-600">{days.map(([day, hours]) => <div key={day} className="flex justify-between gap-4"><span>{day}</span><span>{hours ? `${hours.open} - ${hours.close}` : 'Closed'}</span></div>)}</div></div>
          <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100"><h2 className="text-xl font-bold text-slate-900">Visit us</h2><p className="mt-3 text-slate-600">{clinic.address}</p>{clinic.mapsUrl ? <a href={clinic.mapsUrl} target="_blank" rel="noreferrer" className="mt-5 inline-block font-semibold text-blue-700 hover:underline">Get directions</a> : <p className="mt-5 text-sm text-amber-700">Google Maps directions URL to be configured by the clinic owner.</p>}{clinic.mapsEmbedUrl && <iframe title="Clinic location map" src={clinic.mapsEmbedUrl} className="mt-5 h-48 w-full rounded-lg border-0" loading="lazy" />}</div>
          {clinic.reviewsUrl && <a href={clinic.reviewsUrl} target="_blank" rel="noreferrer" className="block rounded-2xl border border-blue-200 bg-blue-50 p-5 font-semibold text-blue-800 hover:bg-blue-100">Read or leave a Google review</a>}
        </aside>
      </div>
    </div>
  </section>;
};

export default Contact;
