import { Reveal } from "@/components/ui/Reveal";

export function SectionHeading({
  children,
  eyebrow,
}: {
  children: React.ReactNode;
  eyebrow?: string;
}) {
  return (
    <Reveal className="text-center mb-10">
      {eyebrow && (
        <p className="text-xs tracking-[0.3em] uppercase text-secondary mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl">{children}</h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-3">
        <span className="h-px w-10 bg-accent" />
        <span className="text-accent text-sm">✦</span>
        <span className="h-px w-10 bg-accent" />
      </div>
    </Reveal>
  );
}
