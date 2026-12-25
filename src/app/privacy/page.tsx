import type { Metadata } from "next";
import { MarketingPage } from "@/components/mirage-landing/marketing-page";

export const metadata: Metadata = {
  title: "Privacidad · UABC.app",
  description: "Información sobre los datos que utiliza UABC.app.",
};

export default function PrivacyPage() {
  return (
    <MarketingPage section="Privacidad" title="Privacidad" intro="Qué datos utilizamos para ofrecer las funciones de UABC.app.">
      <div className="phantom-information-document">
        <section><h2>Datos de tu cuenta</h2><p>Al registrarte, guardamos tu correo y los datos de perfil que proporciones, como nombre, usuario, campus, unidad académica, carrera, avatar y portada. Utilizamos estos datos para identificar tu cuenta y mostrar tu perfil según tus preferencias.</p></section>
        <section><h2>Lo que compartes</h2><p>Guardamos las publicaciones, reseñas, horarios, artículos, imágenes, archivos y mensajes que envías para que las funciones correspondientes puedan mostrarlos. Las publicaciones y artículos son visibles para otras personas; los mensajes privados se muestran a sus participantes.</p></section>
        <section><h2>Funcionamiento del sitio</h2><p>Usamos datos de sesión para mantener tu acceso y procesar acciones como comentarios y reacciones. No publiques información sensible en espacios públicos.</p></section>
        <section id="cookies"><h2>Cookies</h2><p>La sesión de tu cuenta utiliza una cookie necesaria para mantenerte conectado. Puedes cerrar sesión desde el menú de tu perfil.</p></section>
        <section><h2>Tus datos y contacto</h2><p>Puedes editar varios datos de tu perfil dentro de la aplicación. Para solicitar ayuda con tu cuenta o tus datos, contáctanos en <a href="https://discord.gg/uabc" rel="noopener noreferrer" target="_blank">Discord ↗</a>.</p></section>
      </div>
    </MarketingPage>
  );
}
