'use client';

type SectionHeadingProps = {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
};

export default function SectionHeading({ label, title, description, align = 'center', dark = false }: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const labelColor = dark ? 'text-gold' : 'text-crimson';
  const titleColor = dark ? 'text-white' : 'text-navy';
  const descColor = dark ? 'text-gray-300' : 'text-slate';

  return (
    <div className={`max-w-3xl ${alignClass} mb-12 md:mb-16`}>
      {label && (
        <span className={`inline-block text-sm font-semibold tracking-[0.2em] uppercase mb-3 ${labelColor}`}>
          {label}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-heading font-bold leading-tight ${titleColor}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg md:text-xl leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
