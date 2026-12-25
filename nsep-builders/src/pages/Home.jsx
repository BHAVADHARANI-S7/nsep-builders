import { Link } from 'react-router-dom';
import { asset } from '../utils/asset';
import { ShieldCheck, FileText, MessageCircle, Ruler, Clock, Handshake, CheckCircle2 } from 'lucide-react';

const ICONS = { ShieldCheck, FileText, MessageCircle, Ruler, Clock, Handshake };
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import WhatsAppButton from '../components/WhatsAppButton';
import { services } from '../data/services';
import { aboutContent, whyChoose } from '../data/content';
import { estimatorConfig } from '../data/estimatorConfig';
import { formatINR } from '../utils/formatCurrency';

export default function Home() {
  const lowest = Math.min(...estimatorConfig.qualities.map((q) => q.ratePer100SqFt));
  return (
    <>
      <Hero />

      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <img src={asset('images/exterior-2.jpg')} alt="Completed residential house exterior" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <div>
            <SectionHeading title="About NSEP Builders and Developers" text={aboutContent.introduction} />
            <Link to="/about" className="btn-dark mt-8">Read More About Us</Link>
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x">
          <SectionHeading title="Our Services" text="From first plan to final finish, we cover the work your project needs." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <ServiceCard key={s.id} service={s} />)}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/services" className="btn-outline">All Services</Link>
            <WhatsAppButton message="Hello NSEP Builders and Developers, I would like to know more about your services." label="Ask on WhatsApp" />
          </div>
        </div>
      </section>

      <section className="section bg-ink text-white">
        <div className="container-x">
          <SectionHeading light title="Why Choose Us" />
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((w) => {
              const Icon = ICONS[w.icon] || CheckCircle2;
              return (
                <div key={w.title}>
                  <Icon size={28} className="text-gold-400" />
                  <h3 className="mt-4 text-lg font-bold">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-300">{w.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid items-center gap-8 border border-gold-300 bg-gold-50 p-8 sm:p-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold">Estimate your construction cost</h2>
            <p className="mt-3 max-w-xl text-ink-muted">
              Enter your built-up area and choose a quality tier to get an approximate figure
              {estimatorConfig.isSampleRate ? ' (sample rates, starting from ' : ' (starting from '}{formatINR(lowest)} per 100 sq. ft.).
            </p>
          </div>
          <Link to="/cost-estimator" className="btn-dark justify-self-start lg:justify-self-end">Open Cost Estimator</Link>
        </div>
      </section>

      <section className="section">
        <div className="container-x text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Planning a project? Talk to us.</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-muted">Send an enquiry and the NSEP team will get back to you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gold">Send an Enquiry</Link>
            <WhatsAppButton variant="outline" />
          </div>
        </div>
      </section>
    </>
  );
}
