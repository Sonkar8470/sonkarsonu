import { marqueeStack } from "@/lib/data";

export function Marquee() {
  const items = [...marqueeStack, ...marqueeStack];
  return (
    <div className="mt-10 overflow-hidden bg-[var(--accent)] py-7 text-[var(--accent-ink)] sm:py-8">
      <p className="sr-only">Tech stack: {marqueeStack.join(", ")}</p>
      <div className="anim-marquee flex w-max" aria-hidden="true">
        {items.map((name, i) => (
          <span key={i} className="display whitespace-nowrap px-6 text-[clamp(30px,3.4vw,44px)] font-bold tracking-[-0.02em] sm:px-7">
            {name}
            <span className="pl-6 opacity-40 sm:pl-7">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
