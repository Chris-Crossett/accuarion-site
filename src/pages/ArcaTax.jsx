import { Link } from 'react-router-dom'
import { useEffect } from 'react'

// Every claim on this page is taken from the arcatax-plugin repo on GitHub
// (plugin/README.md, README.md, docs/PRIVACY.md, docs/TERMS.md). If the plugin
// changes what it covers or how it handles data, change this page in the same breath.
const REPO = 'https://github.com/Accuarion/arcatax-plugin'
const PRIVACY = `${REPO}/blob/main/docs/PRIVACY.md`
const TERMS = `${REPO}/blob/main/docs/TERMS.md`
const SUPPORT = 'arcatax@accuarion.com'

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
                ◐ Experimental · 2026 tax year
              </div>
              <h1 className="hl-xl reveal" style={{ animationDelay: '100ms' }}>
                ArcaTax
              </h1>
              <p className="body-lg mt-8 max-w-2xl reveal" style={{ animationDelay: '280ms' }}>
                A Claude plugin that prepares US tax returns for 2026: Form 1040 for individuals, 1120-S
                for S corporations and 1065 for partnerships, plus draft state income tax. Claude
                interviews you; <span className="text-ink-primary">deterministic code does every calculation</span>{' '}
                on your computer.
              </p>
            </div>

            <div className="md:col-span-4 md:text-right reveal" style={{ animationDelay: '420ms' }}>
              <a href={REPO} className="btn-primary">
                Get it on GitHub
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          {/* Stat strip */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5 reveal" style={{ animationDelay: '560ms' }}>
            <Stat n="3" label="Returns: 1040 · 1120-S · 1065" />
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
                W-2s, 1099s, K-1s and business figures through a narrow set of typed tools. It never does the math. Every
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
              Four steps, <span className="italic">the math on your machine.</span>
            </h2>
          </div>

          <div className="space-y-px">
            <Row
              n="01"
              title="Drop your documents in a folder"
              body="Put your W-2s and 1099s in a local tax_docs folder. ArcaTax reads them on your computer and Claude gets only the box amounts. Keep the documents themselves out of the chat."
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
              body="ArcaTax computes the return line by line, gives you a filing guide and can fill in a draft of the official IRS forms, with a Schedule K-1 for each S corporation shareholder or partner. You file it yourself."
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
                'Form 1040 with W-2s, 1099s, SSA-1099 and K-1s, including self-employment, capital gains, rentals and farm income',
                'Form 1120-S, with a Schedule K-1 for each shareholder',
                'Form 1065 for partnerships and LLCs taxed as partnerships, with a Schedule K-1 for each partner',
                'Draft state income tax for full-year residents of the states and DC. Many 2026 state figures are not final',
                'New Jersey and Georgia forms filled with totals only, stamped not for filing',
              ]}
            />
            <CoverageCard
              tone="no"
              title="Not supported"
              items={[
                'E-filing: it is pending IRS approval of Accuarion as a transmitter, with no date',
                'Part-year, nonresident and business state returns',
                'AMT and kiddie tax (flagged, not computed), energy credits and Form 1116',
                'Business returns: fiscal years, depreciation (you bring the figure), special allocations, sales of business property, non-individual partners and partners’ health insurance',
                <>
                  Several other items, listed in the{' '}
                  <a href={`${REPO}#modelling-notes-and-known-gaps`} className="underline underline-offset-4 hover:text-ink-primary">known gaps</a>
                </>,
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
                telemetry and no cloud service, makes no network calls with your tax data, and does not ask
                for or store Social Security numbers. Accuarion receives nothing from it.
              </p>
              <p>
                <span className="text-ink-primary font-medium">The chat still goes to Anthropic.</span>{' '}
                What you type or attach, and the amounts and results ArcaTax returns to Claude, are handled
                under your Claude account's terms. That is why ArcaTax reads your documents from a local
                folder, and why you should keep names, SSNs and documents out of the chat.
              </p>
              <p>
                <span className="text-ink-primary font-medium">You can delete it all.</span>{' '}
                Ask Claude to delete your ArcaTax data, or delete the folder yourself. Removing the plugin does not delete it.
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
            ArcaTax is not a CPA, enrolled agent or law firm, and nothing it produces is
            tax, legal or financial advice. It is experimental, unaudited software. Have a qualified
            professional review any return before you file it. You are responsible for what you file.
          </div>

          <div className="card-gradient-border p-12 md:p-16 text-center max-w-3xl mx-auto">
            <h2 className="hl-md mb-6">Want to try it on your 2026 return?</h2>
            <p className="text-ink-secondary mb-10 max-w-xl mx-auto">
              ArcaTax is a free, open-source plugin. Setup steps are on GitHub. It works in Claude Code and
              in Cowork tasks that run on your computer, not in ordinary Claude chat, on the web or on a phone.
            </p>
            <a href={REPO} className="btn-primary">
              Get it on GitHub
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              <a href={PRIVACY} className="text-ink-secondary underline underline-offset-4 hover:text-ink-primary transition">Privacy policy</a>
              <a href={TERMS} className="text-ink-secondary underline underline-offset-4 hover:text-ink-primary transition">Terms of use</a>
              <a href={`mailto:${SUPPORT}`} className="text-ink-secondary underline underline-offset-4 hover:text-ink-primary transition">{SUPPORT}</a>
            </div>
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
        {items.map((it, i) => (
          <li key={i} className="flex gap-3 text-sm text-ink-secondary leading-relaxed">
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
          <Box title="Chat with Claude" lines={['Asks questions', 'Enters figures via typed tools', 'Goes to Anthropic']} />
          <div className="hidden md:flex flex-col justify-center items-center font-mono text-[10px] text-ink-tertiary gap-1">
            <span>tool calls</span>
            <span className="text-ink-secondary">⇄</span>
          </div>
          <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.04] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300 mb-4">
              Your computer · nothing sent to Accuarion
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              <Box title="tax_docs folder" lines={['W-2s, 1099s', 'read locally']} />
              <Box title="Tax engine" lines={['Pure Python', 'no model in the loop']} />
              <Box title="Your return" lines={['Draft PDF forms', 'Filing guide']} />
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
