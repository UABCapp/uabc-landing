import type { Metadata } from "next";
import { MarketingPage } from "@/components/mirage-landing/marketing-page";
import { ServiceStatus } from "@/components/mirage-landing/service-status";

export const metadata: Metadata = {
  title: "Uptime · UABC.app",
  description: "Estado actual de los servicios de UABC.app y Cima.",
};

export default function UptimePage() {
  return (
    <MarketingPage section="Status / Uptime" title="Disponibilidad" intro="Consulta el estado actual de los servicios que podemos comprobar en vivo.">
      <ServiceStatus />
    </MarketingPage>
  );
}
