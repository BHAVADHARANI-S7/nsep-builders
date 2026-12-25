import { Link } from 'react-router-dom';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import logo from '../../assets/logo/nsep-logo.png';
import { navLinks, siteConfig } from '../../data/siteConfig';
import { services } from '../../data/services';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function Footer() {
  return (
    <footer className="bg-ink text-neutral-300">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-block rounded-sm bg-white p-2">
            <img src={logo} alt={siteConfig.name} className="h-14 w-auto" />
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{siteConfig.intro}</p>
        </div>

        <div>
          <h3 className="text-base font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-gold-300">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold text-white">Services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/contact?service=${encodeURIComponent(s.title)}`} className="hover:text-gold-300">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href={`tel:${siteConfig.phoneDial}`} className="inline-flex items-center gap-2 hover:text-gold-300"><Phone size={16} className="text-gold-400" />{siteConfig.phoneDisplay}</a></li>
            <li><a href={`mailto:${siteConfig.email}`} className="inline-flex items-start gap-2 break-all hover:text-gold-300"><Mail size={16} className="mt-0.5 shrink-0 text-gold-400" />{siteConfig.email}</a></li>
            <li><a href={buildWhatsAppUrl('Hello NSEP Builders and Developers, I would like to enquire about your services.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold-300"><MessageCircle size={16} className="text-gold-400" />Chat on WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-x py-5 text-xs text-neutral-400">
          © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
