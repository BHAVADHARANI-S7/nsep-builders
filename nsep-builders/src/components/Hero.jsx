import { Link } from 'react-router-dom';
import { asset } from '../utils/asset';
import { siteConfig } from '../data/siteConfig';

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <img src={asset('images/exterior-1.jpg')} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
      <div className="container-x flex min-h-[78vh] items-center py-20">
        <div className="max-w-2xl">
          <p className="hero-rise text-sm font-semibold text-gold-300">{siteConfig.name}</p>
          <h1 className="hero-rise-2 mt-4 text-4xl font-extrabold leading-[1.08] sm:text-6xl">
            Building Your Dreams, Creating Your Future.
          </h1>
          <p className="hero-rise-3 mt-6 max-w-xl text-lg leading-relaxed text-neutral-200">{siteConfig.intro}</p>
          <div className="hero-rise-3 mt-9 flex flex-wrap gap-4">
            <Link to="/contact" className="btn-gold">Get a Quote</Link>
            <Link to="/services" className="btn-outline-light">Explore Services</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
