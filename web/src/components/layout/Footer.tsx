import Link from 'next/link';

export interface FooterProps {
  className?: string;
}

export default function Footer({ className = '' }: FooterProps) {
  return (
    <footer className={`border-t border-primary-200 py-5 ${className}`} style={{ borderTopWidth: '0.5px' }}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <p className="font-mono font-normal text-xs min-[450px]:text-sm leading-[1.4] text-primary-400">
            © 2026 Mike De Bastiani. All rights reserved.
          </p>
          <Link
            href="/legal"
            className="font-mono font-normal text-xs min-[450px]:text-sm leading-[1.4] text-primary-400 underline-offset-2 transition-colors duration-150 hover:text-primary-950 hover:underline focus-visible:outline-none focus-visible:underline"
          >
            Privacy &amp; Legal
          </Link>
        </div>
        <p className="hidden min-[800px]:block font-mono font-normal text-sm leading-[1.4] text-primary-400">
          Canton of Aargau, Switzerland
        </p>
      </div>
    </footer>
  );
}