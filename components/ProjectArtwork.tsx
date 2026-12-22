import type { Project } from "@/data/portfolio";

/**
 * Crisp, theme-aware minimalist SVG thumbnails representing each project's architecture.
 * Zero external image requests — sharp at every DPI from 320px to 4K.
 */
export function ProjectArtwork({ artwork }: { artwork: Project["artwork"] }) {
  if (artwork === "testly") {
    return (
      <svg
        viewBox="0 0 400 220"
        className="h-full w-full"
        aria-hidden="true"
        fill="none"
      >
        <defs>
          <pattern id="grid-testly" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="220" fill="url(#grid-testly)" />
        {/* OpenAPI node */}
        <rect x="34" y="82" width="84" height="56" rx="8" className="fill-elevated stroke-border-strong" strokeWidth="1.25" />
        <text x="76" y="106" textAnchor="middle" className="fill-fg font-mono text-[10px] font-medium">OpenAPI</text>
        <text x="76" y="122" textAnchor="middle" className="fill-fg-subtle font-mono text-[9px]">+ story</text>

        {/* Flow line */}
        <path d="M118 110 H156" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="156" cy="110" r="3" fill="var(--accent)" />

        {/* CrewAI / RAG center node */}
        <rect x="158" y="64" width="96" height="92" rx="10" className="fill-accent-soft stroke-accent-border" strokeWidth="1.5" />
        <text x="206" y="96" textAnchor="middle" className="fill-accent font-mono text-[11px] font-semibold">CrewAI</text>
        <text x="206" y="114" textAnchor="middle" className="fill-fg font-mono text-[9.5px]">RAG · pgvector</text>
        <rect x="176" y="126" width="60" height="16" rx="4" className="fill-elevated stroke-accent-border" strokeWidth="1" />
        <text x="206" y="137" textAnchor="middle" className="fill-accent font-mono text-[8.5px]">Redis mem</text>

        {/* Branches to test assertions */}
        <path d="M254 96 H284 V68 H302" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.8" />
        <path d="M254 110 H302" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.8" />
        <path d="M254 124 H284 V152 H302" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.8" />

        {/* Passed tests */}
        <rect x="302" y="54" width="66" height="28" rx="6" className="fill-elevated stroke-border-strong" strokeWidth="1.2" />
        <text x="335" y="72" textAnchor="middle" className="fill-accent font-mono text-[9px]">✓ 200 OK</text>

        <rect x="302" y="96" width="66" height="28" rx="6" className="fill-elevated stroke-border-strong" strokeWidth="1.2" />
        <text x="335" y="114" textAnchor="middle" className="fill-accent font-mono text-[9px]">✓ schema</text>

        <rect x="302" y="138" width="66" height="28" rx="6" className="fill-elevated stroke-border-strong" strokeWidth="1.2" />
        <text x="335" y="156" textAnchor="middle" className="fill-accent font-mono text-[9px]">✓ e2e</text>
      </svg>
    );
  }

  if (artwork === "donation") {
    return (
      <svg
        viewBox="0 0 400 220"
        className="h-full w-full"
        aria-hidden="true"
        fill="none"
      >
        {/* Clean architecture vertical slices */}
        <g>
          {[0, 1, 2].map((i) => {
            const x = 52 + i * 102;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y="36"
                  width="92"
                  height="148"
                  rx="9"
                  className="fill-elevated stroke-border-strong"
                  strokeWidth="1.2"
                />
                <rect
                  x={x + 10}
                  y="48"
                  width="72"
                  height="24"
                  rx="5"
                  className={i === 1 ? "fill-accent-soft stroke-accent-border" : "fill-subtle stroke-border-line"}
                  strokeWidth="1"
                />
                <rect x={x + 10} y="82" width="72" height="44" rx="5" className="fill-subtle/80 stroke-border-line" strokeWidth="1" />
                <rect x={x + 10} y="136" width="72" height="36" rx="5" className="fill-subtle/50 stroke-border-line" strokeWidth="1" />
              </g>
            );
          })}
          <text x="98" y="63" textAnchor="middle" className="fill-fg font-mono text-[9px]">Identity</text>
          <text x="98" y="101" textAnchor="middle" className="fill-fg-muted font-mono text-[8.5px]">JWT + RBAC</text>
          <text x="98" y="114" textAnchor="middle" className="fill-accent font-mono text-[8px]">rot. tokens</text>
          <text x="98" y="157" textAnchor="middle" className="fill-fg-subtle font-mono text-[8.5px]">EF Core</text>

          <text x="200" y="63" textAnchor="middle" className="fill-accent font-mono text-[9px] font-semibold">Domain</text>
          <text x="200" y="101" textAnchor="middle" className="fill-fg font-mono text-[8.5px]">Invariants</text>
          <text x="200" y="114" textAnchor="middle" className="fill-fg-muted font-mono text-[8px]">Value Objs</text>
          <text x="200" y="157" textAnchor="middle" className="fill-fg-subtle font-mono text-[8.5px]">Soft-delete</text>

          <text x="302" y="63" textAnchor="middle" className="fill-fg font-mono text-[9px]">CQRS</text>
          <text x="302" y="101" textAnchor="middle" className="fill-fg-muted font-mono text-[8.5px]">MediatR</text>
          <text x="302" y="114" textAnchor="middle" className="fill-fg-subtle font-mono text-[8px]">Handlers</text>
          <text x="302" y="157" textAnchor="middle" className="fill-accent font-mono text-[8.5px]">Scalar API</text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 220"
      className="h-full w-full"
      aria-hidden="true"
      fill="none"
    >
      {/* Ecommerce REST API window */}
      <rect x="44" y="34" width="312" height="152" rx="10" className="fill-elevated stroke-border-strong" strokeWidth="1.25" />
      <line x1="44" y1="60" x2="356" y2="60" stroke="var(--border)" strokeWidth="1" />
      <circle cx="62" cy="47" r="3" fill="var(--fg-subtle)" fillOpacity="0.4" />
      <circle cx="74" cy="47" r="3" fill="var(--fg-subtle)" fillOpacity="0.4" />
      <circle cx="86" cy="47" r="3" fill="var(--accent)" fillOpacity="0.8" />
      <text x="200" y="50" textAnchor="middle" className="fill-fg-subtle font-mono text-[9px]">api/v1 — ASP.NET Core</text>

      {/* Endpoint rows */}
      <rect x="62" y="76" width="276" height="28" rx="5" className="fill-subtle/70 stroke-border-line" strokeWidth="1" />
      <text x="74" y="94" className="fill-accent font-mono text-[9.5px] font-semibold">GET</text>
      <text x="108" y="94" className="fill-fg font-mono text-[9.5px]">/products?sort=price</text>
      <text x="326" y="94" textAnchor="end" className="fill-accent font-mono text-[8.5px]">REDIS HIT</text>

      <rect x="62" y="112" width="276" height="28" rx="5" className="fill-accent-soft stroke-accent-border" strokeWidth="1" />
      <text x="74" y="130" className="fill-accent font-mono text-[9.5px] font-semibold">POST</text>
      <text x="108" y="130" className="fill-fg font-mono text-[9.5px]">/orders/checkout</text>
      <text x="326" y="130" textAnchor="end" className="fill-fg font-mono text-[8.5px]">STRIPE</text>

      <rect x="62" y="148" width="276" height="24" rx="5" className="fill-subtle/50 stroke-border-line" strokeWidth="1" />
      <text x="74" y="164" className="fill-fg-muted font-mono text-[9px]">JWT</text>
      <text x="108" y="164" className="fill-fg-muted font-mono text-[9px]">PostgreSQL · EF Core</text>
      <text x="326" y="164" textAnchor="end" className="fill-fg-subtle font-mono text-[8.5px]">201 Created</text>
    </svg>
  );
}
