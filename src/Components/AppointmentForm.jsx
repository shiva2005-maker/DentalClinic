import { useState } from 'react';
import clinic from '../config/clinic';

const initialForm = { name: '', phone: '', email: '', date: '', time: '', treatment: '', message: '', consent: false };

const AppointmentForm = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter a phone number.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Please enter a valid email address.';
    if (!form.date) nextErrors.date = 'Please choose a preferred date.';
    if (!form.time) nextErrors.time = 'Please choose a preferred time.';
    if (!form.treatment) nextErrors.treatment = 'Please select a service.';
    if (!form.consent) nextErrors.consent = 'Please consent to being contacted about this request.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });
    if (!validate()) return;
    if (!clinic.formspreeEndpoint) {
      setStatus({ type: 'error', message: 'The appointment form is not connected yet. Please use the phone or WhatsApp options while the clinic owner adds a Formspree endpoint.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(import.meta.env.VITE_FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, consent: undefined }),
      });
      if (!response.ok) throw new Error('Request failed');
      setForm(initialForm);
      setStatus({ type: 'success', message: 'Thanks. Your appointment request has been sent. The clinic will contact you to confirm.' });
    } catch {
      setStatus({ type: 'error', message: 'We could not send your request. Please try again or contact the clinic directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass = 'mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100';
  const errorText = (name) => errors[name] && <p className="mt-1 text-sm text-red-700" role="alert">{errors[name]}</p>;

  return <form id="appointment" onSubmit={submitHandler} noValidate className="space-y-5" aria-describedby="appointment-status">
    <div className="grid gap-5 sm:grid-cols-2">
      <label>Full name<input name="name" value={form.name} onChange={updateField} className={fieldClass} autoComplete="name" />{errorText('name')}</label>
      <label>Phone number<input name="phone" type="tel" value={form.phone} onChange={updateField} className={fieldClass} autoComplete="tel" />{errorText('phone')}</label>
      <label>Email<input name="email" type="email" value={form.email} onChange={updateField} className={fieldClass} autoComplete="email" />{errorText('email')}</label>
      <label>Preferred date<input name="date" type="date" value={form.date} onChange={updateField} className={fieldClass} min={new Date().toISOString().split('T')[0]} />{errorText('date')}</label>
      <label>Preferred time<input name="time" type="time" value={form.time} onChange={updateField} className={fieldClass} />{errorText('time')}</label>
      <label>Service<select name="treatment" value={form.treatment} onChange={updateField} className={fieldClass}><option value="">Choose a service</option><option>Consultation</option><option>Teeth cleaning</option><option>Tooth filling</option><option>Braces or aligners</option><option>Dental implants</option><option>Other</option></select>{errorText('treatment')}</label>
    </div>
    <label>Message<textarea name="message" value={form.message} onChange={updateField} rows="4" className={fieldClass} placeholder="Tell us briefly how we can help." /></label>
    <label className="flex items-start gap-3 text-sm text-slate-600"><input name="consent" type="checkbox" checked={form.consent} onChange={updateField} className="mt-1 h-4 w-4 accent-blue-600" /> <span>I agree to be contacted about this appointment request.</span></label>
    {errorText('consent')}
    <div id="appointment-status" aria-live="polite" className={status.type === 'success' ? 'rounded-lg bg-emerald-50 p-4 text-emerald-800' : status.type === 'error' ? 'rounded-lg bg-red-50 p-4 text-red-800' : ''}>{status.message}</div>
    <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-wait disabled:opacity-60">{isSubmitting ? 'Sending request...' : 'Request appointment'}</button>
  </form>;
};

export default AppointmentForm;
