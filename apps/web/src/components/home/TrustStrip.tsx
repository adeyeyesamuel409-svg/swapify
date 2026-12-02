import { PackagePlus, Repeat, Search, ShieldCheck } from "lucide-react";
import { FadeUp } from "../motion";

const STEPS = [
  {
    icon: PackagePlus,
    step: "01",
    title: "List it",
    body: "Snap a photo, set a fair value.",
  },
  {
    icon: Search,
    step: "02",
    title: "Match nearby",
    body: "Find swaps within walking distance.",
  },
  {
    icon: Repeat,
    step: "03",
    title: "Swap & confirm",
    body: "Hand over in person, confirm the swap.",
  },
];

/**
 * Slim how-it-works / trust band. Keeps the #how-it-works anchor used by the
 * header and footer navigation while staying out of the catalog's way.
 */
export default function TrustStrip() {
  return (
    <section id="how-it-works" className="border-t border-line bg-surface-2">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="grid gap-6 text-center sm:grid-cols-3 sm:gap-4 sm:text-left">
            {STEPS.map(({ icon: Icon, step, title, body }) => (
              <div key={step} className="flex items-start gap-3 sm:justify-center">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-primary/10 text-primary-soft">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy">
                    <span className="mr-1.5 text-xs font-bold text-line-strong">{step}</span>
                    {title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{body}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden />
            Payments held in escrow until both sides confirm the swap.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
