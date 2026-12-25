import type { Metadata } from "next";
import { MarketingPage } from "@/components/mirage-landing/marketing-page";

export const metadata: Metadata = {
  title: "Términos · UABC.app",
  description: "Condiciones de uso de UABC.app.",
};

export default function TermsPage() {
  return (
    <MarketingPage section="Términos" title="Términos de uso" intro="Reglas básicas para participar en UABC.app y utilizar sus herramientas.">
      <div className="phantom-information-document">
        <section><h2>Tu cuenta</h2><p>Usa información propia para registrarte y protege el acceso a tu cuenta. Eres responsable de las publicaciones, reseñas, mensajes y artículos que compartas desde ella.</p></section>
        <section><h2>Convivencia</h2><p>Participa con respeto. No publiques contenido que acose, amenace, suplante a otra persona o revele datos privados de terceros. Las reseñas deben reflejar experiencias auténticas y mantener un trato respetuoso hacia los profesores y demás miembros de la comunidad.</p></section>
        <section><h2>Marketplace</h2><p>Las publicaciones de compraventa son responsabilidad de quienes las crean. Revisa el artículo y acuerda las condiciones directamente con la otra persona antes de concretar una operación. UABC.app no procesa pagos ni participa en las transacciones.</p></section>
        <section><h2>Horarios e información académica</h2><p>Los horarios y datos de materias pueden cambiar. Confirma grupos, cupos y fechas en los canales oficiales de la universidad antes de tomar decisiones académicas.</p></section>
        <section><h2>Moderación y cambios</h2><p>Podemos retirar contenido o restringir cuentas que incumplan estas reglas. También podemos actualizar las funciones y estos términos; la versión vigente siempre estará disponible en esta página.</p></section>
        <section><h2>Contacto</h2><p>Si necesitas ayuda o quieres reportar contenido, escríbenos en <a href="https://discord.gg/uabc" rel="noopener noreferrer" target="_blank">nuestro Discord ↗</a>.</p></section>
      </div>
    </MarketingPage>
  );
}
