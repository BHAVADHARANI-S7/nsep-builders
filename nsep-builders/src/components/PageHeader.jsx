export default function PageHeader({ title, text }) {
  return (
    <section className="bg-ink text-white">
      <div className="container-x py-14 sm:py-20">
        <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
        <div className="mt-5 h-1 w-14 bg-gold-500" />
        {text && <p className="mt-5 max-w-2xl leading-relaxed text-neutral-300">{text}</p>}
      </div>
    </section>
  );
}
