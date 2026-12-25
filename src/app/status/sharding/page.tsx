import type { Metadata } from "next";
import { MarketingPage } from "@/components/mirage-landing/marketing-page";
import { ShardStatus } from "@/components/mirage-landing/shard-status";

export const metadata: Metadata = {
  title: "Sharding · UABC.app",
  description: "Shards actuales y planeados de Cima para Discord.",
};

export default function ShardingPage() {
  return (
    <MarketingPage section="Status / Sharding" title="Sharding" intro="Estado de los shards de Discord.">
      <ShardStatus />
    </MarketingPage>
  );
}
