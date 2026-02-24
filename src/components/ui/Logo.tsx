import Link from 'next/link';

export default function Logo({ className = '', variant = 'dark' }: { className?: string; variant?: 'dark' | 'light' }) {
  const textColor = variant === 'light' ? 'text-white' : 'text-charcoal';

  return (
    <Link href="/" className={`flex items-center gap-3 group ${className}`}>
      <div className="relative w-10 h-10 bg-crimson rounded-sm flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
        <span className="text-white font-heading text-2xl font-bold leading-none">L</span>
      </div>
      <div className="flex flex-col">
        <span className={`text-lg font-bold tracking-wider leading-tight ${textColor}`}>
          LANDAU
        </span>
        <span className={`text-[10px] font-semibold tracking-[0.3em] leading-tight ${textColor} opacity-80`}>
          ADVISERS
        </span>
      </div>
    </Link>
  );
}
