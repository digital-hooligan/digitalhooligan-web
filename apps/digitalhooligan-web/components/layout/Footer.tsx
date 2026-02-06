import Link from "next/link";
import Image from "next/image";

const LOGO_SRC = "/brand/digital_hooligan_logo_square.png";

export default function Footer() {
  return (
    <footer className="border-t border-dh-border bg-dh-carbon px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8 text-sm text-dh-muted">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-xl py-1 pr-2 transition-colors hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dh-carbon"
              aria-label="Invariant (Studio) homepage"
            >
              <div className="relative h-7 w-7 overflow-hidden rounded-lg bg-white/95 shadow-[0_0_24px_rgba(255,255,255,0.08)]">
                <Image
                  src={LOGO_SRC}
                  alt="Invariant (Studio) mark"
                  fill
                  sizes="28px"
                  className="object-contain"
                />
              </div>

              <div className="leading-tight">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
                  Invariant
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/60">
                  Studio
                </p>
              </div>
            </Link>

            <p className="max-w-md text-dh-muted">
              Invariant is the studio brand. Digital Hooligan LLC is the legal
              entity. Scientia is an internal system.
            </p>

            <p className="max-w-md text-dh-muted/80">
              Invariant delivers scoped execution: templates, SOP packs, and
              workflow patterns designed for repeatable work—without implying
              autonomy, authority, or outcomes.
            </p>

            <p className="text-dh-muted/80">
              NAICS 541511 · SAM.gov registered · SDVOSB · VOSB · SBA 8(a)
              Business Development
            </p>
            <p className="text-dh-muted/80">UEI/CAGE available upon request.</p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
                Explore
              </p>
              <ul className="space-y-1.5">
                <li>
                  <Link
                    href="/services"
                    className="transition-colors hover:text-dh-steel-blue"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps"
                    className="transition-colors hover:text-dh-steel-blue"
                  >
                    Systems
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ops-toys"
                    className="transition-colors hover:text-dh-steel-blue"
                  >
                    Custos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/operator-notes"
                    className="transition-colors hover:text-dh-steel-blue"
                  >
                    Operator Notes
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
                Company
              </p>
              <ul className="space-y-1.5">
                <li>
                  <Link
                    href="/company"
                    className="transition-colors hover:text-dh-steel-blue"
                  >
                    Company
                  </Link>
                </li>
                <li>
                  <Link
                    href="/gov"
                    className="transition-colors hover:text-dh-steel-blue"
                  >
                    Governance
                  </Link>
                </li>
                <li>
                  <Link
                    href="/labs"
                    className="transition-colors hover:text-dh-steel-blue"
                  >
                    Labs
                  </Link>
                </li>
              </ul>

              <p className="mt-2 text-xs text-dh-muted/80">
                Labs are explorations, not products.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
                Legal
              </p>
              <ul className="space-y-1.5">
                <li>
                  <Link
                    href="/privacy"
                    className="transition-colors hover:text-dh-steel-blue"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="transition-colors hover:text-dh-steel-blue"
                  >
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Required disclaimers (verbatim) */}
        <div className="rounded-2xl border border-dh-border bg-dh-panel p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
            Disclosures
          </p>

          <div className="mt-3 space-y-3 text-xs leading-relaxed text-dh-muted">
            <p>
              Pricing is shown as “Starting at” for the lowest tier only. Exact
              scope and final pricing are confirmed in the proposal after
              discovery. Timelines assume timely client inputs and no unapproved
              scope changes. Anything not included is handled via an add-on,
              separate SOW, or change order.
            </p>
            <p>
              Scope is fixed to the selected tier’s defined deliverables. Any
              work outside scope is quoted and confirmed in writing as an add-on
              or change order before work proceeds.
            </p>
            <p>
              Third-party fees (cloud services, licenses, APIs, hardware,
              shipping, travel) are not included unless explicitly stated. They
              are pass-through costs with prior approval.
            </p>
            <p>
              Ongoing support and response targets apply only when explicitly
              included in the Statement of Work (SOW) or a support add-on. No
              24/7 support is implied by default.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-dh-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Digital Hooligan LLC. All rights
            reserved.
          </p>
          <p className="text-dh-muted/80">
            Digital Hooligan LLC is the legal entity. Invariant is the studio
            brand. Scientia is an internal system.
          </p>
        </div>
      </div>
    </footer>
  );
}
