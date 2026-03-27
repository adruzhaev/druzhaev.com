import Link from "next/link";

export function ContactLink({
  href,
  display,
}: {
  href: string;
  display: string;
}) {
  return (
    <Link
      className="flex items-center justify-between py-4 text-sm text-muted hover:text-foreground transition-colors group"
      target="_black"
      href={href}
    >
      <span>{display}</span>
      <svg
        className="w-4 h-4 ml-2 opacity-60 group-hover:opacity-100 transition-opacity"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4 12L12 4M12 4H6M12 4V10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
