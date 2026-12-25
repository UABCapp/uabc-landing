import Link from "next/link";
import { MirageNav } from "./landing";

export function MarketingPage({
  title,
  intro,
  children,
}: {
  section: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <main className="phantom-page phantom-information-page">
      <MirageNav />
      <div className="phantom-information-content">
        <div className="phantom-information-intro">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        {children}
      </div>
      <footer className="phantom-information-footer">
        <Link href="/">Inicio</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/status">Estado</Link>
        <Link href="/terms">Términos</Link>
        <Link href="/privacy">Privacidad</Link>
        <a href="https://discord.gg/uabc" rel="noopener noreferrer" target="_blank">Soporte ↗</a>
      </footer>
    </main>
  );
}
