export default function SectionHeading({ title, text, align = 'left', light = false }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : '';
  return (
    <div className={`max-w-2xl ${alignment}`}>
      <h2 className={`text-3xl font-bold sm:text-4xl ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      <div className={`mt-4 h-1 w-14 bg-gold-500 ${align === 'center' ? 'mx-auto' : ''}`} />
      {text && <p className={`mt-5 leading-relaxed ${light ? 'text-neutral-300' : 'text-ink-muted'}`}>{text}</p>}
    </div>
  );
}
