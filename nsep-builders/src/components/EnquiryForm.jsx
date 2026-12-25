import { useState } from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import { services } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import { validateEnquiry } from '../utils/validators';
import { buildWhatsAppUrl, buildMailtoUrl } from '../utils/whatsapp';

const OTHER = 'Other / Not sure';

function composeMessage(v) {
  const lines = [
    `Hello ${siteConfig.name}, I would like to make an enquiry.`,
    '',
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    v.email.trim() ? `Email: ${v.email.trim()}` : false,
    `Service required: ${v.service}`,
    `Project location: ${v.location.trim()}`,
    v.message.trim() ? `Message: ${v.message.trim()}` : false,
  ];
  return lines.filter((line) => line !== false).join('\n');
}

export default function EnquiryForm({ initialService = '', initialMessage = '' }) {
  const [values, setValues] = useState({
    name: '', phone: '', email: '', service: initialService, location: '', message: initialMessage,
  });
  const [errors, setErrors] = useState({});
  const [waUrl, setWaUrl] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const submit = (channel) => (e) => {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    const text = composeMessage(values);
    if (channel === 'whatsapp') {
      const url = buildWhatsAppUrl(text);
      setWaUrl(url);
      const win = window.open(url, '_blank', 'noopener,noreferrer');
      if (!win) window.location.href = url; // pop-up blocked: open in this tab instead
    } else {
      window.location.href = buildMailtoUrl(`Enquiry – ${values.service}`, text);
    }
  };

  const err = (name) => errors[name] && <p id={`${name}-error`} className="mt-1 text-xs text-red-700">{errors[name]}</p>;
  const cls = (name) => `field ${errors[name] ? 'field-error' : ''}`;
  const aria = (name) => ({ 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `${name}-error` : undefined });

  return (
    <form onSubmit={submit('whatsapp')} noValidate className="space-y-5 border border-neutral-200 bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Your name *</label>
          <input id="name" name="name" value={values.name} onChange={onChange} autoComplete="name" className={cls('name')} {...aria('name')} />
          {err('name')}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">Phone number *</label>
          <input id="phone" name="phone" type="tel" value={values.phone} onChange={onChange} autoComplete="tel" className={cls('phone')} {...aria('phone')} />
          {err('phone')}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email address</label>
          <input id="email" name="email" type="email" value={values.email} onChange={onChange} autoComplete="email" className={cls('email')} {...aria('email')} />
          {err('email')}
        </div>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-medium">Service required *</label>
          <select id="service" name="service" value={values.service} onChange={onChange} className={cls('service')} {...aria('service')}>
            <option value="">Select a service</option>
            {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
            <option value={OTHER}>{OTHER}</option>
          </select>
          {err('service')}
        </div>
      </div>
      <div>
        <label htmlFor="location" className="mb-1.5 block text-sm font-medium">Project location *</label>
        <input id="location" name="location" value={values.location} onChange={onChange} className={cls('location')} {...aria('location')} />
        {err('location')}
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows={4} value={values.message} onChange={onChange} className="field" />
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn-gold"><MessageCircle size={18} /> Send via WhatsApp</button>
        <button type="button" onClick={submit('email')} className="btn-outline"><Mail size={18} /> Send via Email</button>
      </div>
      {waUrl && (
        <p className="border-l-4 border-gold-500 bg-gold-50 p-3 text-sm">
          WhatsApp not opened? <a href={waUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Click here to send your enquiry</a>.
        </p>
      )}
      <p className="text-xs text-ink-muted">
        Submitting opens WhatsApp (or your email app) with your details pre-filled so you can send them to us. Nothing is stored on this website.
      </p>
    </form>
  );
}
