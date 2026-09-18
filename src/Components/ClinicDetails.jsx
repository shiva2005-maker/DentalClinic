import clinic from '../config/clinic';

const ClinicDetails = () => <section className="border-y border-slate-200 bg-slate-50 px-6 py-16">
  <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
    <div><p className="font-semibold uppercase tracking-widest text-blue-700">Meet your care team</p><h2 className="mt-3 text-3xl font-bold text-slate-900">A more comfortable way to visit the dentist</h2><div className="mt-6 flex gap-5"><div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-blue-100 text-center text-xs text-blue-800">Doctor photo<br />to be added</div><div><h3 className="text-xl font-bold text-slate-900">{clinic.doctor.name}</h3><p className="mt-1 text-sm text-slate-600">{clinic.doctor.qualification}</p><p className="mt-1 text-sm text-slate-600">{clinic.doctor.specialties}</p><p className="mt-3 text-slate-600">{clinic.doctor.bio}</p></div></div><a href="/about" className="mt-6 inline-block font-semibold text-blue-700 hover:underline">Learn more about the clinic</a></div>
    <div><p className="font-semibold uppercase tracking-widest text-blue-700">A welcoming space</p><h2 className="mt-3 text-3xl font-bold text-slate-900">Designed around your visit</h2><div className="mt-6 grid grid-cols-2 gap-4">{['/BannerImages/Banner_img_1.jpg', '/BannerImages/Banner_img_2.jpg', '/BannerImages/Banner_img_3.jpg'].map((image, index) => <img key={image} src={image} alt={`Sakthi Dental Clinic environment view ${index + 1}`} loading="lazy" className="h-36 w-full rounded-xl object-cover" />)}</div><a href="/contact#appointment" className="mt-6 inline-block rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">Request a visit</a></div>
  </div>
</section>;

export default ClinicDetails;
