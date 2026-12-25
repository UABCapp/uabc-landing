import type { Metadata } from "next";
import { MarketingPage } from "@/components/mirage-landing/marketing-page";
import { ServiceStatus } from "@/components/mirage-landing/service-status";

export const metadata: Metadata = {
  title: "Estado · UABC.app",
  description: "Comprueba el estado de UABC.app y sus datos.",
};

export default function StatusPage() {
  return (
    <MarketingPage section="Estado" title="Estado del servicio" intro="Disponibilidad reciente de UABC.app y sus servicios.">
      <ServiceStatus />
      <div className="phantom-information-note">Si algo no funciona como esperas, cuéntanos en <a href="https://discord.gg/uabc" rel="noopener noreferrer" target="_blank">Discord ↗</a>.</div>
    </MarketingPage>
  );
}
