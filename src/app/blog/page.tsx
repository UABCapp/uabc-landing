import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/mirage-landing/marketing-page";
import "./blog.css";

export const metadata: Metadata = {
  title: "Blog · UABC.app",
  description: "Notas sobre UABC.app. El primer texto explica qué pedimos al crear una cuenta y qué no.",
};

const posts = [
  {
    href: "/blog/cuentas",
    date: "21 dic 2026",
    dateTime: "2026-12-21",
    title: "¿Qué pedimos al crear tu cuenta?",
    summary: "El comentario salió en un grupo no oficial de UABC. Qué pedimos, qué no, y cómo queda guardada la contraseña.",
  },
];

export default function BlogPage() {
  return (
    <MarketingPage section="Blog" title="Blog" intro="Notas sobre cómo está hecha UABC.app. Cada texto nuevo se suma a esta lista.">
      <div className="blog-list">
        {posts.map((post) => (
          <Link href={post.href} key={post.href}>
            <time dateTime={post.dateTime}>{post.date}</time>
            <span>
              <h2>{post.title}</h2>
              <p>{post.summary}</p>
            </span>
          </Link>
        ))}
      </div>
    </MarketingPage>
  );
}
