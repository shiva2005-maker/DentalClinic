const clinic = {
  name: 'Sakthi Dental Clinic',
  email: 'info@sakthidentalclinic.in',
  phones: ['+91 9862890897', '+91 9363298118'],
  address: 'B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109, India',
  mapsUrl: import.meta.env.VITE_GOOGLE_MAPS_URL || '',
  mapsEmbedUrl: import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || '',
  reviewsUrl: import.meta.env.VITE_GOOGLE_REVIEWS_URL || '',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '',
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  websiteUrl: import.meta.env.VITE_SITE_URL || window.location.origin,
  hours: {
    Sunday: null,
    Monday: { open: '09:00', close: '19:00' },
    Tuesday: { open: '09:00', close: '19:00' },
    Wednesday: { open: '09:00', close: '19:00' },
    Thursday: { open: '09:00', close: '19:00' },
    Friday: { open: '09:00', close: '19:00' },
    Saturday: { open: '09:00', close: '19:00' },
  },
  doctor: {
    name: 'Dr. Anupriya',
    photo: '',
    qualification: '[Add verified qualification]',
    registration: '[Add verified registration details]',
    specialties: '[Add verified specialties]',
    experience: '[Add verified experience]',
    bio: 'Add a clinic-approved professional biography here.',
  },
};

export default clinic;
