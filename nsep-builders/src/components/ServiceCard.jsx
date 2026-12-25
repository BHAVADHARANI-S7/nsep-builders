import { Link } from 'react-router-dom';

export default function ServiceCard({ service }) {
  return (
    <article className="flex flex-col overflow-hidden border border-neutral-200 bg-white">
      <img src={service.image} alt={service.title} loading="lazy" className="aspect-[3/2] w-full object-cover" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{service.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">{service.description}</p>
        <Link to={`/contact?service=${encodeURIComponent(service.title)}`} className="btn-dark mt-6 self-start">
          Enquire Now
        </Link>
      </div>
    </article>
  );
}
