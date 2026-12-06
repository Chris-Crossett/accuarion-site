import { useEffect } from 'react'

// Website-only notices. Every factual statement here describes how THIS site
// works (static GitHub Pages site, Google Fonts, no analytics, no cookies, no
// forms, theme choice in localStorage). If any of that changes (an analytics
// script, a form, a cookie), update this page in the same change.
// Not reviewed by counsel; have it reviewed before relying on it.
const EFFECTIVE = 'December 6, 2026'

function LegalPage({ eyebrow, title, children }) {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div className="pt-40 md:pt-48 pb-24">
      <div className="container-accu">
        <div className="mb-14 max-w-3xl">
          <div className="eyebrow mb-6 reveal">{eyebrow}</div>
          <h1 className="hl-xl reveal" style={{ animationDelay: '100ms' }}>{title}</h1>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-tertiary">
            Effective {EFFECTIVE}
          </p>
        </div>
        <div className="max-w-3xl space-y-10">{children}</div>
      </div>
    </div>
  )
}

function Block({ title, children }) {
  return (
    <section className="border-t border-white/10 pt-8">
      <h2 className="font-display text-2xl tracking-tight text-ink-primary mb-4">{title}</h2>
      <div className="space-y-4 text-ink-secondary leading-relaxed">{children}</div>
    </section>
  )
}

const Mail = () => (
  <a href="mailto:chris@accuarion.com" className="underline hover:text-ink-primary">chris@accuarion.com</a>
)

export function Privacy() {
  return (
    <LegalPage eyebrow="Legal" title={<>Privacy <span className="grad-text italic">notice.</span></>}>
      <Block title="What this covers">
        <p>
          This notice covers the accuarion.com website, operated by Accuarion, Inc. Our products
          (ArcaERP, ArcaTrust, ArcaTax and ArcaCore) have their own terms and privacy policies, which
          apply when you use them.
        </p>
      </Block>
      <Block title="What we collect">
        <p>
          <span className="text-ink-primary">Nothing through the site itself.</span> There are no
          accounts, no forms, no analytics or tracking scripts, no advertising, and no cookies.
        </p>
        <p>
          If you email us (for example, using a waitlist, early-access or inquiry link), we receive your
          email address and whatever you write. We use it to reply and, if you asked, to tell you when
          a product is available.
        </p>
      </Block>
      <Block title="What stays on your device">
        <p>
          If you switch between light and dark mode, the site remembers your choice in your browser's
          local storage. It never leaves your device, and clearing your browser data removes it.
        </p>
      </Block>
      <Block title="Services that see your visit">
        <p>
          Like any website, ours relies on a few providers that necessarily receive technical
          information, such as your IP address and browser details, when you visit:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li><span className="text-ink-primary">GitHub Pages</span> hosts the site.</li>
          <li><span className="text-ink-primary">Cloudflare</span> provides our domain's DNS.</li>
          <li><span className="text-ink-primary">Google Fonts</span> serves the site's typefaces.</li>
        </ul>
        <p>Each handles that information under its own privacy policy.</p>
      </Block>
      <Block title="Sharing">
        <p>We do not sell or rent personal information, and we do not share your emails with anyone for marketing.</p>
      </Block>
      <Block title="Your choices">
        <p>
          You can ask us to delete your emails or remove you from a waitlist at any time by writing
          to <Mail />.
        </p>
      </Block>
      <Block title="Changes">
        <p>If the site starts collecting anything new, we will update this notice and its effective date first.</p>
      </Block>
    </LegalPage>
  )
}

export function Terms() {
  return (
    <LegalPage eyebrow="Legal" title={<>Terms of <span className="grad-text italic">use.</span></>}>
      <Block title="About this site">
        <p>
          accuarion.com is operated by Accuarion, Inc. It describes our company and products for general
          information. Using a product is governed by that product's own terms, not by this page.
        </p>
      </Block>
      <Block title="Not professional advice">
        <p>
          Nothing on this site is tax, legal, accounting, investment or financial advice. ArcaTax in
          particular is experimental software, and any return it prepares should be reviewed by a
          qualified professional before filing.
        </p>
      </Block>
      <Block title="Forward-looking information">
        <p>
          Some products are pre-launch or in development. Descriptions of them are plans, not
          commitments, and may change or not happen. Nothing on this site is an offer to sell, or a
          solicitation of an offer to buy, any security or investment, including any interest in an
          ArcaCore project.
        </p>
      </Block>
      <Block title="Accuracy">
        <p>
          We work to keep the site accurate, but it is provided "as is", without warranties of any
          kind. If you spot something wrong, tell us at <Mail />.
        </p>
      </Block>
      <Block title="Intellectual property">
        <p>
          Accuarion, ArcaERP, ArcaTrust, ArcaTax and ArcaCore are names of Accuarion, Inc. The site's
          content and design belong to Accuarion, Inc. and may not be copied for commercial use without
          permission.
        </p>
      </Block>
      <Block title="Links">
        <p>Links to other sites are provided for convenience; we are not responsible for their content.</p>
      </Block>
      <Block title="Limitation of liability">
        <p>
          To the extent the law allows, Accuarion, Inc. is not liable for any loss arising from your use
          of this website or reliance on its content.
        </p>
      </Block>
      <Block title="Changes">
        <p>We may update these terms; the effective date above shows when they last changed.</p>
      </Block>
    </LegalPage>
  )
}
