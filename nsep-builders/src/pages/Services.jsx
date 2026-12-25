import PageHeader from '../components/PageHeader';
import ServiceCard from '../components/ServiceCard';
import WhatsAppButton from '../components/WhatsAppButton';
import { services } from '../data/services';

export default function Services() {
  return (
    <>
      <PageHeader title="Our Services" text="Construction, planning, renovation and consultation under one team." />
      <section className="section">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => <ServiceCard key={s.id} service={s} />)}
        </div>
        <div className="container-x mt-14 flex flex-col items-start gap-4 border border-neutral-200 bg-paper p-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-semibold">Not sure which service you need? Ask us directly.</p>
          <WhatsAppButton message="Hello NSEP Builders and Developers, I need help choosing the right service for my project." label="Ask on WhatsApp" />
        </div>
      </section>
    </>
  );
}
