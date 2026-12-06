import { Link } from 'react-router-dom'
import { useEffect } from 'react'

// Public page for ArcaCore. Deliberately generic: the underlying project
// materials are a confidential, non-binding proposal. Do NOT add site
// locations, counties, landowners, vendors, partners, reactor models,
// capacities or financial figures here without Chris's explicit say-so.
const INQUIRE =
  'mailto:chris@accuarion.com?subject=ArcaCore%20inquiry&body=I%27d%20like%20to%20learn%20more%20about%20ArcaCore.'

export default function ArcaCore() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="pb-32">
      {/* ============================================================ */}
      {/* HERO                                                          */}
      {/* ============================================================ */}
      <section className="pt-40 md:pt-48 pb-20">
        <div className="container-accu">
          <Link to="/products" className="eyebrow inline-flex items-center gap-2 mb-10 hover:text-ink-secondary transition reveal">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M19 12H5m6-6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            All products
          </Link>

          <div className="grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300 mb-6 reveal">
                ◐ Early development · Infrastructure
              </div>
              <h1 className="hl-xl reveal" style={{ animationDelay: '100ms' }}>
                ArcaCore
              </h1>
              <p className="body-lg mt-8 max-w-2xl reveal" style={{ animationDelay: '280ms' }}>
                Power and compute, built together. ArcaCore is developing campuses that pair
                <span className="text-ink-primary"> on-site advanced nuclear generation</span> with a
                secure, below-grade AI compute vault, so capacity doesn't wait on the grid.
              </p>
            </div>

            <div className="md:col-span-4 md:text-right reveal" style={{ animationDelay: '420ms' }}>
              <a href={INQUIRE} className="btn-primary">
                Partner &amp; tenant inquiries
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          {/* Concept strip: words, not figures */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5 reveal" style={{ animationDelay: '560ms' }}>
            <Stat n="Behind" label="the meter" />
            <Stat n="Modular" label="Power pods" />
            <Stat n="Below grade" label="Compute vault" />
            <Stat n="Zero" label="Municipal water for cooling" />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THE PROBLEM                                                    */}
      {/* ============================================================ */}
      <section className="py-24">
        <div className="container-accu">
          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
            <div className="md:col-span-5">
              <div className="eyebrow mb-4">Why it exists</div>
              <h2 className="hl-lg">
                AI is increasingly limited by <span className="grad-text italic">power.</span>
              </h2>
            </div>
            <div className="md:col-span-7 space-y-6">
              <p className="body-lg">
                The constraint on new AI capacity is increasingly electricity: how much is available,
                how firm it is, and how long it takes to connect.
              </p>
              <p className="text-ink-secondary leading-relaxed">
                ArcaCore's answer is to put firm, carbon-free generation on the same campus as the
                compute it serves. Power is produced on site and delivered behind the meter, so the
                data hall's capacity is set by the campus design rather than by a utility
                interconnection queue.
              </p>
              <p className="text-ink-secondary leading-relaxed">
                It is the same discipline as the rest of Accuarion, applied to infrastructure: model the
                whole system honestly, from capital structure to heat balance, before anyone pours concrete.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* DESIGN PRINCIPLES                                              */}
      {/* ============================================================ */}
      <section className="py-24">
        <div className="container-accu">
          <div className="mb-16 max-w-2xl">
            <div className="eyebrow mb-4">Design principles</div>
            <h2 className="hl-lg">
              One campus, <span className="italic">engineered as a system.</span>
            </h2>
          </div>

          <div className="space-y-px">
            <Row
              n="01"
              title="Behind-the-meter generation"
              body="Advanced nuclear microreactors generate power on the campus itself. No transmission build-out, no waiting for grid capacity, and a firm supply that runs around the clock."
            />
            <Row
              n="02"
              title="Modular pod redundancy"
              body="Generation is split across independent, below-grade power pods rather than one reactor hall. A pod can be isolated for maintenance while the others carry the load, and each pod maps to its own compute quadrant for single- or multi-tenant leasing."
            />
            <Row
              n="03"
              title="A subterranean compute vault"
              body="The data hall sits below grade, built as a shell for high-density AI racks. Tenants bring their own servers and in-hall fit-out; the campus delivers power, cooling and security to the demarcation point."
            />
            <Row
              n="04"
              title="Water-free cooling"
              body="Heat is rejected with dry coolers, supported by a closed-loop geothermal borefield. No municipal water is consumed, which matters in the dry regions where land and power are most available."
            />
            <Row
              n="05"
              title="Defense in depth"
              body="Three security layers: an outer campus perimeter with a staffed gatehouse, a biometric lobby and badge-interlocked access to the vault, and a double-fenced protected area around the reactors, designed to federal nuclear security standards. Access controls are designed to keep IT staff out of nuclear zones."
            />
            <Row
              n="06"
              title="Built with partners"
              body="Each campus is planned as a project-level partnership: Accuarion originates and develops the project, alongside established technology, site and capital partners."
            />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CAMPUS DIAGRAM: schematic only, no dimensions or figures     */}
      {/* ============================================================ */}
      <section className="py-24">
        <div className="container-accu">
          <div className="mb-12 max-w-2xl">
            <div className="eyebrow mb-4">The campus, in section</div>
            <h2 className="hl-lg">Power below. <span className="italic">Compute beside it.</span></h2>
          </div>
          <CampusSchematic />
        </div>
      </section>

      {/* ============================================================ */}
      {/* WHO IT'S FOR                                                   */}
      {/* ============================================================ */}
      <section className="py-24">
        <div className="container-accu">
          <div className="mb-16 max-w-2xl">
            <div className="eyebrow mb-4">Who we're talking to</div>
            <h2 className="hl-lg">Looking for the <span className="italic">right partners.</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card
              tag="01"
              title="AI compute tenants"
              body="Organizations that need firm, dedicated capacity for high-density AI workloads and want it on a defined schedule rather than an open-ended grid queue."
            />
            <Card
              tag="02"
              title="Technology & site partners"
              body="Advanced reactor developers, landowners with industrial sites, and engineering firms interested in co-locating generation and compute."
            />
            <Card
              tag="03"
              title="Capital partners"
              body="Infrastructure investors and lenders who understand long-lived energy assets and want exposure to the power side of AI."
            />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* DISCLAIMER + CTA                                               */}
      {/* ============================================================ */}
      <section className="py-24">
        <div className="container-accu">
          <div className="max-w-3xl mx-auto mb-12 font-mono text-[11px] leading-relaxed text-ink-tertiary border-l-2 border-amber-accent/40 pl-5">
            ArcaCore is in early development. The designs described here are plans, not commitments, and
            depend on partner agreements, financing, site control and regulatory licensing, including
            licensing of the reactor technology. Nothing on this page is an offer to sell or a
            solicitation to buy any security.
          </div>

          <div className="card-gradient-border p-12 md:p-16 text-center max-w-3xl mx-auto">
            <h2 className="hl-md mb-6">Building the power behind AI?</h2>
            <p className="text-ink-secondary mb-10 max-w-xl mx-auto">
              If you're a prospective tenant, technology partner or capital partner, we'd like to hear
              from you. Inquiries go straight to the founder.
            </p>
            <a href={INQUIRE} className="btn-primary">
              Start a conversation
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

// ============================================================
// PRESENTATION COMPONENTS
// ============================================================

function Stat({ n, label }) {
  return (
    <div className="bg-obsidian-800 px-6 py-8">
      <div className="font-display text-2xl md:text-3xl tracking-tight text-ink-primary mb-2">{n}</div>
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-tertiary">{label}</div>
    </div>
  )
}

function Row({ n, title, body }) {
  return (
    <div className="grid md:grid-cols-12 gap-4 md:gap-8 py-8 border-t border-white/5">
      <div className="md:col-span-1 font-mono text-xs text-ink-tertiary pt-1">{n}</div>
      <h3 className="md:col-span-4 font-display text-xl md:text-2xl tracking-tight text-ink-primary">{title}</h3>
      <p className="md:col-span-7 text-ink-secondary leading-relaxed">{body}</p>
    </div>
  )
}

function Card({ tag, title, body }) {
  return (
    <div className="card-gradient-border p-8 h-full flex flex-col">
      <div className="eyebrow mb-6">{tag}</div>
      <h3 className="font-display text-2xl tracking-tight mb-4 text-ink-primary">{title}</h3>
      <p className="text-sm text-ink-secondary leading-relaxed flex-1">{body}</p>
    </div>
  )
}

// Stylized cross-section. Not to scale; intentionally carries no
// dimensions, depths, counts or capacities.
function CampusSchematic() {
  return (
    <div className="card-gradient-border p-5">
      <div className="rounded-[0.85rem] bg-obsidian-900/80 p-6 md:p-10">
        <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ink-tertiary mb-6">
          <span>Schematic section</span>
          <span>Not to scale</span>
        </div>

        {/* At grade */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <Zone className="sm:col-span-3" tone="neutral" title="Gatehouse" sub="Layer 1 · perimeter" />
          <Zone className="sm:col-span-4" tone="neutral" title="HQ & secure lobby" sub="Layer 2 · biometric" />
          <Zone className="sm:col-span-5" tone="cool" title="Dry coolers" sub="Water-free heat rejection" />
        </div>

        {/* Ground line */}
        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-gradient-to-r from-amber-accent/50 via-amber-accent/30 to-amber-accent/50" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-accent/80">Grade</span>
          <div className="h-px flex-1 bg-gradient-to-r from-amber-accent/50 via-amber-accent/30 to-amber-accent/50" />
        </div>

        {/* Below grade */}
        <div className="grid grid-cols-12 gap-3">
          <Zone className="col-span-12 md:col-span-6" tone="blue" title="AI compute vault" sub="High-density racks · tenant fit-out" tall />
          <div className="col-span-12 md:col-span-6 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.04] p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300 mb-3">
              Protected area · Layer 3
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['Pod A', 'Pod B', 'Pod C', 'Pod D'].map((p) => (
                <div key={p} className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-4 text-center">
                  <div className="font-display text-sm text-ink-primary">{p}</div>
                  <div className="text-[10px] text-ink-tertiary mt-1">Microreactor pod</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-dashed border-white/10 px-4 py-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-ink-tertiary">
          Closed-loop geothermal borefield · supplemental cooling
        </div>
      </div>
    </div>
  )
}

function Zone({ className = '', tone, title, sub, tall }) {
  const tones = {
    neutral: 'border-white/10 bg-white/[0.02]',
    cool: 'border-sky-400/25 bg-sky-400/[0.04]',
    blue: 'border-[#4F7DFF]/30 bg-[#4F7DFF]/[0.06]',
  }
  return (
    <div className={`rounded-xl border p-4 ${tones[tone]} ${tall ? 'min-h-[10rem] flex flex-col justify-center' : ''} ${className}`}>
      <div className="font-display text-base text-ink-primary tracking-tight">{title}</div>
      <div className="text-xs text-ink-tertiary mt-1">{sub}</div>
    </div>
  )
}
