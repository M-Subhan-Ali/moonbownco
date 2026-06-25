export function AnnouncementBar({ text }: { text: string }) {
  if (!text) return null;
  const items = Array.from({ length: 6 }, (_, i) => i);
  return (
    <div className="bg-primary text-white/90 overflow-hidden">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] py-2">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0" aria-hidden={group === 1}>
            {items.map((i) => (
              <span
                key={i}
                className="mx-8 text-xs tracking-[0.2em] uppercase whitespace-nowrap flex items-center gap-3"
              >
                <span className="text-accent">✦</span>
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
