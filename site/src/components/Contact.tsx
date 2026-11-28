import SectionHeading from "./ui/SectionHeading";
import { CONTACT } from "@/lib/content";

export default function Contact() {
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONTACT.mapQuery)}`;

  return (
    <section id="contact" className="relative py-28 md:py-36 bg-charcoal">
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        <div>
          <SectionHeading eyebrow="Get started" title="Book A Trial Class"
            intro="Give us a call to schedule your first class. Tell us who's training and we'll find the right class to start with." />
          <a href={CONTACT.phoneHref}
            className="mt-10 inline-flex items-center gap-3 font-heading font-bold text-lg tracking-[0.15em] bg-accent text-bone px-8 py-4 uppercase hover:bg-accent/90 transition-colors">
            Call {CONTACT.phone}
          </a>
          <dl className="mt-12 space-y-6">
            {[
              { label: "Location", value: `${CONTACT.street}, ${CONTACT.city} ${CONTACT.zip}`, href: directionsHref },
              { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
            ].map(({ label, value, href }) => (
              <div key={label}>
                <dt className="font-heading font-bold text-xs tracking-[0.2em] text-accent uppercase">{label}</dt>
                <dd className="mt-1 font-body text-lg text-bone/80 tracking-wide">
                  <a href={href} className="hover:text-accent transition-colors"
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <iframe title="Map to Reaper HQ" loading="lazy" className="w-full h-80 lg:h-[26rem] border border-bone/10 grayscale invert-[0.9]"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&z=15&output=embed`} />
          <a href={directionsHref} target="_blank" rel="noopener noreferrer"
            className="mt-4 inline-block font-heading font-semibold text-sm tracking-[0.2em] uppercase text-accent hover:text-bone transition-colors">
            Get directions &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
