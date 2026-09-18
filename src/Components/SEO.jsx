/* eslint-disable react/prop-types */
import { useEffect } from 'react';
import clinic from '../config/clinic';

const SEO = ({ title, description }) => {
  useEffect(() => {
    document.title = `${title} | ${clinic.name}`;
    const setMeta = (name, content, property = false) => {
      const attribute = property ? 'property' : 'name';
      let element = document.head.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) { element = document.createElement('meta'); element.setAttribute(attribute, name); document.head.appendChild(element); }
      element.setAttribute('content', content);
    };
    setMeta('description', description);
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:type', 'website', true);
    setMeta('og:url', window.location.href, true);
    setMeta('og:site_name', clinic.name, true);
    const structuredData = { '@context': 'https://schema.org', '@type': 'Dentist', name: clinic.name, url: clinic.websiteUrl, email: clinic.email, telephone: clinic.phones[0], address: { '@type': 'PostalAddress', streetAddress: clinic.address } };
    let schema = document.head.querySelector('script[data-clinic-schema]');
    if (!schema) { schema = document.createElement('script'); schema.type = 'application/ld+json'; schema.dataset.clinicSchema = 'true'; document.head.appendChild(schema); }
    schema.textContent = JSON.stringify(structuredData);
    const canonical = document.head.querySelector('link[rel="canonical"]') || document.head.appendChild(document.createElement('link'));
    canonical.rel = 'canonical'; canonical.href = window.location.href;
  }, [title, description]);
  return null;
};

export default SEO;
