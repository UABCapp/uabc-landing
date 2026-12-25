"use client";

import { useEffect, useState } from "react";

type Status = { shard?: { last_seen: string; guild_count: number } | null };

export function ShardStatus() {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    let active = true;
    fetch("/api/status", { cache: "no-store" })
      .then((response) => response.ok ? response.json() as Promise<Status> : null)
      .then((data) => { if (active) setStatus(data); })
      .catch(() => { if (active) setStatus(null); });
    return () => { active = false; };
  }, []);
  const connected = Boolean(status?.shard && Date.now() - new Date(status.shard.last_seen).getTime() < 150_000);
  const shards = [
    { number: "00", name: "Discord", active: connected },
    { number: "01", name: "Discord", active: false },
    { number: "02", name: "Cima AI", active: false },
  ];
  return (
    <div className="phantom-shards">
      <div className="phantom-shards-heading"><span>Shard</span><span>Servicio</span><span>Estado</span></div>
      {shards.map((shard) => (
        <div className="phantom-shard-row" key={shard.number}>
          <span className="phantom-shard-number">{shard.number}</span>
          <strong className="phantom-shard-name">{shard.name}</strong>
          <span className="phantom-shard-state" data-state={shard.active ? "online" : "offline"}><i aria-hidden="true" />{shard.active ? "Online" : "Offline"}</span>
        </div>
      ))}
    </div>
  );
}
