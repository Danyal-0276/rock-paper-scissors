import Link from "next/link";

interface ModeCardProps {
  href: string;
  title: string;
  description: string;
  cta: string;
}

export function ModeCard({ href, title, description, cta }: ModeCardProps) {
  return (
    <Link href={href} className="mode-card">
      <h2>{title}</h2>
      <p>{description}</p>
      <span>{cta} →</span>
    </Link>
  );
}
