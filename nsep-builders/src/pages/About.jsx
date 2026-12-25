import { Link } from 'react-router-dom';
import { asset } from '../utils/asset';
import { CheckCircle2, Target, Eye } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import { aboutContent, whyChoose } from '../data/content';
import { siteConfig } from '../data/siteConfig';

export default function About() {
  return (
    <>
      <PageHeader title="About Us" text={aboutContent.introduction} />

      <section className="section bg-paper">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="border border-neutral-200 bg-white p-8">
            <Target className="text-gold-600" size={30} />
            <h2 className="mt-4 text-2xl font-bold">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-ink-muted">{aboutContent.mission}</p>
          </div>
          <div className="border border-neutral-200 bg-white p-8">
            <Eye className="text-gold-600" size={30} />
            <h2 className="mt-4 text-2xl font-bold">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-ink-muted">{aboutContent.vision}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <img src={asset('images/interior-1.jpg')} alt="Finished interior" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <div>
            <SectionHeading title="Our Commitment to Quality" />
            <ul className="mt-6 space-y-3">
              {aboutContent.quality.map((q) => (
                <li key={q} className="flex gap-3 text-ink-muted"><CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold-600" />{q}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-ink text-white">
        <div className="container-x">
          <SectionHeading light title={`Why choose ${siteConfig.name}`} />
          <ul className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {whyChoose.map((w) => (
              <li key={w.title}>
                <h3 className="font-bold text-gold-300">{w.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-300">{w.text}</p>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn-gold mt-10">Get a Quote</Link>
        </div>
      </section>
    </>
  );
}
