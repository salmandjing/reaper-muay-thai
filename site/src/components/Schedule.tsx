import SectionHeading from "./ui/SectionHeading";
import AnimatedSection from "./AnimatedSection";
import { SCHEDULE, type Audience } from "@/lib/content";

const AUDIENCE_STYLE: Record<Audience, string> = {
  Kids: "bg-accent text-bone",
  Teens: "border border-accent text-accent",
  Adults: "border border-bone/25 text-bone/60",
};

export default function Schedule() {
  return (
    <section id="schedule" className="relative py-28 md:py-36 bg-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow="Grand opening" title="Class Schedule"
          intro="All levels welcome. Beginners encouraged — no experience needed for any class." />
        <div className="mt-14 grid lg:grid-cols-3 gap-4">
          {SCHEDULE.map(({ days, classes }, i) => (
            <AnimatedSection key={days} delay={i * 0.1} className="bg-smoke/50 border border-bone/10 border-t-4 border-t-accent p-6 md:p-8">
              <h3 className="font-heading font-black text-3xl text-bone uppercase tracking-wide">{days}</h3>
              <ul className="mt-6 divide-y divide-bone/10">
                {classes.map((c) => (
                  <li key={c.time + c.name} className="py-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-heading font-bold text-lg text-bone uppercase tracking-wide">{c.name}</span>
                      <span className="shrink-0 font-body text-base text-accent tracking-wide">{c.time}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <span className={`font-heading font-bold text-[0.65rem] tracking-[0.2em] uppercase px-2 py-0.5 ${AUDIENCE_STYLE[c.audience]}`}>
                        {c.audience}
                      </span>
                      {c.note && <span className="font-body text-sm text-bone/50 tracking-wide">{c.note}</span>}
                    </div>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
