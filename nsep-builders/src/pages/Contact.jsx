import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import EnquiryForm from '../components/EnquiryForm';
import WhatsAppButton from '../components/WhatsAppButton';
import { siteConfig } from '../data/siteConfig';

export default function Contact() {
  const [params] = useSearchParams();
  const service = params.get('service') || '';
  const message = params.get('message') || '';

  return (
    <>
      <PageHeader title="Contact Us" text="Call, message or send an enquiry – we'll get back to you." />
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <h2 className="text-2xl font-bold">{siteConfig.name}</h2>
            <ul className="space-y-5">
              <li className="flex gap-4"><Phone className="mt-1 shrink-0 text-gold-600" size={20} />
                <div><p className="text-sm text-ink-muted">Phone</p><a href={`tel:${siteConfig.phoneDial}`} className="font-semibold hover:text-gold-600">{siteConfig.phoneDisplay}</a></div></li>
              <li className="flex gap-4"><Mail className="mt-1 shrink-0 text-gold-600" size={20} />
                <div><p className="text-sm text-ink-muted">Email</p><a href={`mailto:${siteConfig.email}`} className="break-all font-semibold hover:text-gold-600">{siteConfig.email}</a></div></li>
              <li className="flex gap-4"><MapPin className="mt-1 shrink-0 text-gold-600" size={20} />
                <div><p className="text-sm text-ink-muted">Address</p><p className="font-semibold">{siteConfig.address}</p></div></li>
            </ul>
            <WhatsAppButton />

          </div>
          <div className="lg:col-span-3">
            <h2 className="mb-5 text-2xl font-bold">Send an enquiry</h2>
            <EnquiryForm key={`${service}|${message}`} initialService={service} initialMessage={message} />
          </div>
        </div>
      </section>
    </>
  );
}
