import { site, whatsappLink } from "@/lib/site";

const others = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "LinkedIn", value: site.name, href: site.linkedin },
  { label: "GitHub", value: "abdishakoorx", href: site.github },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section scroll-mt-16 bg-cobalt text-white">
      <div className="section-grid">
        <div className="section-head">
          <h2 className="section-title">Tell me about your business</h2>
        </div>
        <div className="section-body">
          <p className="max-w-xl text-xl leading-relaxed">
            Say what you sell and what slows you down. WhatsApp is the quickest way to reach me.
          </p>
          <a
            href={whatsappLink("Hi Abdishakoor, I'd like to talk about software for my business.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-signal mt-8 text-lg"
          >
            WhatsApp {site.phone}
          </a>
          <dl className="card mt-10 text-ink">
            {others.map((item) => (
              <div key={item.label} className="flex flex-wrap justify-between gap-2 border-b border-ink/20 px-5 py-4 last:border-0">
                <dt className="label">{item.label}</dt>
                <dd className="break-all font-semibold">
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">{item.value}</a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
