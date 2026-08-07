import Link from "next/link";

export function ModeCard({ href, title, description, cta }) {
  return (
    <Link href={href} className="mode-card">
      <h2>{title}</h2>
      <p>{description}</p>
      <span>{cta} →</span>
    </Link>
  );
}
