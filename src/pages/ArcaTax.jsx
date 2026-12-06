import { Link } from 'react-router-dom'
import { useEffect } from 'react'

// Every claim on this page is taken from the ArcaTax engine's own README,
// data-handling doc and source (v0.1.0). If the engine changes what it
// covers or how it handles data, change this page in the same breath.
const EARLY_ACCESS =
  'mailto:chris@accuarion.com?subject=ArcaTax%20early%20access&body=Please%20let%20me%20know%20when%20ArcaTax%20is%20available.'

export default function ArcaTax() {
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
                ◐ In development · 2026 tax year
              </div>
              <h1 className="hl-xl reveal" style={{ animationDelay: '100ms' }}>
                ArcaTax
              </h1>
              <p className="body-lg mt-8 max-w-2xl reveal" style={{ animationDelay: '280ms' }}>
                A local-first federal tax engine for Form 1040. Claude interviews you and enters your
                documents; <span className="text-ink-primary">deterministic code does every calculation</span>;
                your files never leave your computer.
              </p>
            </div>

            <div className="md:col-span-4 md:text-right reveal" style={{ animationDelay: '420ms' }}>
              <a href={EARLY_ACCESS} className="btn-primary">
                Get early access
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          {/* Stat strip */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5 reveal" style={{ animationDelay: '560ms' }}>
            <Stat n="1040" label="+ Schedules A–E" />
            <Stat n="0" label="AI-computed figures" />
            <Stat n="Local" label="Where your files live" />
            <Stat n="None" label="Telemetry · cloud service" />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THE PRINCIPLE                                                  */}
      {/* ============================================================ */}
      <section className="py-24">
        <div className="container-accu">
          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
            <div className="md:col-span-5">
              <div className="eyebrow mb-4">The principle</div>
              <h2 className="hl-lg">
                The AI asks. <span className="grad-text italic">The engine counts.</span>
              </h2>
            </div>
            <div className="md:col-span-7 space-y-6">
              <p className="body-lg">
                Language models are good at conversation and bad at arithmetic you can defend to the IRS.
                So ArcaTax splits the job along that line.
              </p>
              <p className="text-ink-secondary leading-relaxed">
                Claude runs the interview: it asks about your year, reads what you tell it, and enters your
                W-2s, 1099s and K-1s through a narrow set of typed tools. It never does the math. Every
                figure on the return comes from a pure Python engine with no model in the loop, driven by a
                rules file where each IRS number is tagged with its source.
              </p>
              <p className="text-ink-secondary leading-relaxed">
                Rounding follows the paper form: whole dollars, half up, rounded values carried forward.
                Income under $100,000 uses the IRS Tax Table midpoint method, so the answer matches the
                table, not just the bracket formula.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* HOW IT WORKS                                                   */}
      {/* ============================================================ */}
      <section className="py-24">
        <div className="container-accu">
          <div className="mb-16 max-w-2xl">
            <div className="eyebrow mb-4">How it works</div>
            <h2 className="hl-lg">
              Four steps, <span className="italic">all on your machine.</span>
            </h2>
          </div>

          <div className="space-y-px">
            <Row
              n="01"
              title="Drop your documents in a folder"
              body="Put your W-2s and 1099s in a local tax_docs folder. ArcaTax reads them on your computer. You never upload or attach them to a chat."
            />
            <Row
              n="02"
              title="Confirm what was read"
              body="Each extracted document is shown back to you and is saved to your return only after you confirm it. Anything you don't recognize can be discarded."
            />
            <Row
              n="03"
              title="Answer the interview"
              body="Claude asks only what the engine says is still missing or unclear: filing status, dependents, deductions, estimated payments. The engine drives the questions."
            />
            <Row
              n="04"
              title="Get a draft return"
              body="ArcaTax computes the return line by line and can write the figures onto the official IRS Form 1040 PDF, export your source documents as TXF, and give you a filing guide."
            />
          </div>

          <FlowDiagram />
        </div>
      </section>

      {/* ============================================================ */}
      {/* COVERAGE                                                       */}
      {/* ============================================================ */}
      <section className="py-24">
        <div className="container-accu">
          <div className="mb-16 max-w-2xl">
            <div className="eyebrow mb-4">Coverage</div>
            <h2 className="hl-lg">
              What it handles, and <span className="italic">what it doesn't.</span>
            </h2>
            <p className="body-lg mt-8">
              A tax tool that hides its gaps is worse than one that has them. Here is the honest list.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <CoverageCard
              tone="yes"
              title="Modelled today"
              items={[
                'Form 1040, lines 1a through 37',
                'W-2 wages; 1099-INT, -DIV, -B and -NEC',
                'Schedule A (itemized), B, C (self-employment), D (capital gains), E (rentals)',
                'S-corporation K-1 (Form 1120-S) pass-throughs',
                'Self-employment tax, Additional Medicare Tax (8959), Net Investment Income Tax (8960)',
                'Qualified business income deduction (8995) and the qualified dividends / capital gains worksheet',
                '2026 parameters from IRS Rev. Proc. 2025-32 and statute',
              ]}
            />
            <CoverageCard
              tone="no"
              title="Not modelled yet"
              items={[
                'Alternative minimum tax (AMT)',
                'Earned income credit (EITC) and premium tax credit',
                'Education credits and foreign tax credit',
                'The 2025–2028 tips, overtime and auto-loan interest deductions',
                'State returns',
                'E-filing: ArcaTax prepares a draft; you file it',
              ]}
            />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* PRIVACY POSTURE                                                */}
      {/* ============================================================ */}
      <section className="py-24">
        <div className="container-accu">
          <div className="p-8 md:p-10 border border-white/10 rounded-2xl bg-white/[0.02] max-w-3xl">
            <div className="eyebrow mb-3">Privacy posture, stated carefully</div>
            <div className="space-y-4 text-ink-secondary leading-relaxed">
              <p>
                <span className="text-ink-primary font-medium">The engine and your files stay on your computer.</span>{' '}
                Your return is stored in a folder in your home directory, in owner-only files. ArcaTax has no
                telemetry and no cloud service, makes no network calls with your tax data, and never stores
                Social Security numbers.
              </p>
              <p>
                <span className="text-ink-primary font-medium">The AI sees only the numbers you discuss.</span>{' '}
                Not your name, SSN, address or employer IDs, unless you type them into the chat yourself.
                Anything you attach to a chat leaves your computer, which is exactly why ArcaTax reads your
                documents from a local folder instead.
              </p>
              <p>
                <span className="text-ink-primary font-medium">One command removes everything.</span>{' '}
                A purge tool deletes your saved return, pending extractions and exported files after you confirm it in your own words. Your original documents are left untouched.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* DISCLAIMER + CTA                                               */}
      {/* ============================================================ */}
      <section className="py-24">
        <div className="container-accu">
          <div className="max-w-3xl mx-auto mb-12 font-mono text-[11px] leading-relaxed text-ink-tertiary border-l-2 border-amber-accent/40 pl-5">
            ArcaTax is not a CPA, enrolled agent, attorney or tax software vendor, and nothing it produces is
            tax, legal or financial advice. It is experimental, unaudited software. Have a qualified
            professional review any return before you file it. You are responsible for what you file.
          </div>

          <div className="card-gradient-border p-12 md:p-16 text-center max-w-3xl mx-auto">
            <h2 className="hl-md mb-6">Want to try it on your 2026 return?</h2>
            <p className="text-ink-secondary mb-10 max-w-xl mx-auto">
              ArcaTax is in development and not yet publicly released. Ask for early access and you'll hear
              from the founder when it's ready.
            </p>
            <a href={EARLY_ACCESS} className="btn-primary">
              Get early access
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

function CoverageCard({ tone, title, items }) {
  const yes = tone === 'yes'
  return (
    <div className="card-gradient-border p-8 md:p-10 h-full">
      <div className={`font-mono text-[10px] uppercase tracking-[0.18em] mb-6 ${yes ? 'text-emerald-300' : 'text-amber-accent'}`}>
        {yes ? '● ' : '○ '}{title}
      </div>
      <ul className="space-y-3">
        {items.map((it) => (
          <li key={it} className="flex gap-3 text-sm text-ink-secondary leading-relaxed">
            <span className={`shrink-0 mt-[0.45rem] w-1.5 h-1.5 rounded-full ${yes ? 'bg-emerald-400' : 'bg-amber-accent/60'}`} />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// A plain diagram of the trust boundary. No figures, no sample return:
// it shows where data goes, not what a return looks like.
function FlowDiagram() {
  return (
    <div className="mt-16 card-gradient-border p-5">
      <div className="rounded-[0.85rem] bg-obsidian-900/80 p-6 md:p-8">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-tertiary mb-6">
          Where your data goes
        </div>
        <div className="grid md:grid-cols-[1fr_auto_1.6fr] gap-6 items-stretch">
          <Box title="Chat with Claude" lines={['Asks questions', 'Enters documents via typed tools', 'Sees only the numbers you discuss']} />
          <div className="hidden md:flex flex-col justify-center items-center font-mono text-[10px] text-ink-tertiary gap-1">
            <span>tool calls</span>
            <span className="text-ink-secondary">⇄</span>
          </div>
          <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.04] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300 mb-4">
              Your computer · never uploaded
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              <Box title="tax_docs folder" lines={['W-2s, 1099s', 'read locally']} />
              <Box title="Tax engine" lines={['Pure Python', 'no model in the loop']} />
              <Box title="Your return" lines={['Form 1040 PDF', 'TXF export']} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Box({ title, lines }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
      <div className="font-display text-base text-ink-primary tracking-tight mb-2">{title}</div>
      {lines.map((l) => (
        <div key={l} className="text-xs text-ink-tertiary leading-relaxed">{l}</div>
      ))}
    </div>
  )
}
