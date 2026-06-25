import { Truck, ShieldCheck, Sparkles, Gem, Lock } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const badges = [
  { icon: Truck, label: "Fast & Secure Delivery" },
  { icon: ShieldCheck, label: "Secure Payments + Bank Deposit" },
  { icon: Sparkles, label: "Exclusive & Trendy Designs" },
  { icon: Gem, label: "Premium Quality Guarantee" },
  { icon: Lock, label: "Secure Payment & Privacy" },
];

export function WhyChooseUs() {
  return (
    <section className="bg-surface border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5 text-center">
        {badges.map((b, i) => (
          <Reveal key={b.label} delay={i * 90}>
            <div className="group flex flex-col items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 text-secondary transition-all duration-500 group-hover:bg-secondary group-hover:text-white group-hover:scale-110">
                <b.icon size={24} strokeWidth={1.4} />
              </span>
              <span className="text-xs uppercase tracking-wide text-muted">
                {b.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
