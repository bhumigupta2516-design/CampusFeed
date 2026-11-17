import Link from 'next/link';

export function BrandMark({
  href = '/',
  tone = 'dark',
}: {
  href?: string;
  tone?: 'dark' | 'light';
}) {
  const textColor = tone === 'light' ? 'text-white' : 'text-slate-950';
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 font-display text-lg font-bold tracking-tight ${textColor} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 rounded-md`}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="28" height="28" rx="8" fill="#6D28D9" />
        <path
          d="M8.5 14.5C8.5 10.9101 11.4101 8 15 8H19.5V12.2H15C13.7297 12.2 12.7 13.2297 12.7 14.5C12.7 15.7703 13.7297 16.8 15 16.8H19.5V21H15C11.4101 21 8.5 18.0899 8.5 14.5Z"
          fill="#FFFFFF"
        />
        <circle cx="18.2" cy="14.5" r="2.2" fill="#F97316" />
      </svg>
      <span>CampusFeed</span>
    </Link>
  );
}
