import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/mirage-landing/marketing-page";

export const metadata: Metadata = {
  title: "Agreement · UABC.app",
  description: "Acuerdo de uso de UABC.app.",
};

export default function AgreementPage() {
  return (
    <MarketingPage section="Terms / Agreement" title="Acuerdo de uso" intro="Reglas claras para publicar, conversar y usar las herramientas de la comunidad.">
      <div className="phantom-information-document">
        <section><h2>Tu participación</h2><p>Publica desde tu propia cuenta y comparte contenido que tengas derecho a usar. Las conversaciones, reseñas y mensajes deben respetar a las personas: evita la suplantación, el acoso, las amenazas y la divulgación de datos privados de terceros.</p></section>
        <section><h2>Reseñas y profesores</h2><p>Cuenta experiencias propias con información concreta. Puedes expresar una opinión crítica, pero evita atribuir hechos que no puedas sostener o publicar datos personales de docentes y estudiantes.</p></section>
        <section><h2>Horarios académicos</h2><p>El generador usa la oferta que tenemos disponible para proponer combinaciones. Antes de inscribirte, confirma grupos, cupos, horarios y fechas en los canales oficiales de la universidad.</p></section>
        <section><h2>Compras entre personas</h2><p>Quien publica un artículo describe su estado y precio. Comprador y vendedor acuerdan directamente entrega y pago; UABC.app no procesa pagos ni participa en la operación. Revisa el artículo antes de concretar la compra.</p></section>
        <section><h2>Moderación y ayuda</h2><p>Podemos retirar contenido o restringir una cuenta que incumpla estas reglas. Si necesitas reportar una publicación o pedir ayuda, usa las herramientas de la app o contáctanos por <a href="https://discord.gg/uabc" rel="noopener noreferrer" target="_blank">Discord ↗</a>.</p></section>
        <section><h2>Documento completo</h2><p>Este resumen acompaña a los <Link href="/terms">términos de uso</Link>. Allí encontrarás las condiciones aplicables a la cuenta y a cada función.</p></section>
      </div>
    </MarketingPage>
  );
}
