import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/mirage-landing/marketing-page";

export const metadata: Metadata = {
  title: "Notice · UABC.app",
  description: "Aviso sobre los datos y el contenido compartido en UABC.app.",
};

export default function NoticePage() {
  return (
    <MarketingPage section="Terms / Notice" title="Aviso de privacidad" intro="Qué información guardamos, dónde aparece y cómo puedes cambiarla.">
      <div className="phantom-information-document">
        <section><h2>Datos de tu cuenta</h2><p>Guardamos tu correo y los datos que agregas al registrarte o editar tu perfil: nombre, usuario, fecha de nacimiento, campus, unidad académica, carrera, avatar y portada. Tu correo se usa para acceder a la cuenta y verificarla; no aparece en tu perfil público.</p></section>
        <section><h2>Lo que compartes</h2><p>Las publicaciones del feed, reseñas y artículos de Marketplace se muestran a la comunidad. Al guardar un horario, puede aparecer una vista del calendario en el feed. Los mensajes privados se muestran a quienes participan en cada conversación.</p></section>
        <section><h2>Imágenes y archivos</h2><p>Si adjuntas fotos o archivos a una publicación, comentario o mensaje, los guardamos para que puedan verse en ese contenido. Revisa las imágenes antes de publicarlas: otras personas podrán ver los archivos de contenido público.</p></section>
        <section><h2>Sesión y preferencias</h2><p>Una cookie de sesión mantiene tu acceso. En Perfil puedes cambiar tus datos visibles y en Ajustes puedes elegir cómo interactúan otras personas con tus publicaciones.</p></section>
        <section><h2>Ayuda con tus datos</h2><p>Para revisar el uso de datos por función, consulta la <Link href="/privacy">página de privacidad</Link>. Si necesitas ayuda con tu cuenta, puedes escribirnos en <a href="https://discord.gg/uabc" rel="noopener noreferrer" target="_blank">Discord ↗</a>.</p></section>
      </div>
    </MarketingPage>
  );
}
