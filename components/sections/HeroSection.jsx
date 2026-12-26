import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/projects";
import { site, whatsappLink } from "@/lib/site";

export default function HeroSection() {
  return (
    <section className="py-14 md:py-20">
      <div className="wrap grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-5xl font-extrabold leading-[1.02] md:text-7xl">
            Software that keeps your business selling
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft md:text-xl">
            I&apos;m {site.name}, a freelance developer in Nairobi. I build online shops, point of sale
            systems and billing tools for small and medium businesses.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={whatsappLink("Hi Abdishakoor, I'd like to talk about software for my business.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Chat on WhatsApp
            </a>
            <Link href="/#work" className="btn">See what I build</Link>
          </div>
        </div>

        <div className="card lg:col-span-5">
          <Image
            src="/abdishakoor.png"
            alt={site.name}
            width={800}
            height={800}
            priority
            className="aspect-4/3 w-full border-b-2 border-ink bg-signal object-cover object-top"
          />
          <ul>
            {products.map((product) => (
              <li key={product.slug} className="border-b border-ink/20 last:border-0">
                <Link href={`/projects/${product.slug}`} className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-signal">
                  <span className="font-semibold">{product.title}</span>
                  <span className="status">live</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
