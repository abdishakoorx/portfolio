import Image from "next/image";
import Link from "next/link";
import { products, earlierWork } from "@/lib/projects";
import { whatsappLink } from "@/lib/site";

export default function ProjectsSection() {
  return (
    <section id="work" className="section scroll-mt-16">
      <div className="wrap">
        <h2 className="section-title">What I build</h2>
        <p className="mt-4 max-w-xl text-lg text-soft">Three systems made for day-to-day business. Ask for a demo of any of them.</p>

        <div className="mt-12 space-y-12">
          {products.map((product) => (
            <article key={product.slug} className="card grid lg:grid-cols-12">
              <div className="border-b-2 border-ink bg-paper lg:col-span-7 lg:border-b-0 lg:border-r-2">
                <Image
                  src={product.images[0].src}
                  alt={product.images[0].alt}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1024px) 660px, 100vw"
                  className="aspect-16/10 h-full w-full object-cover object-top-left"
                />
              </div>
              <div className="flex flex-col p-6 md:p-8 lg:col-span-5">
                <span className="status">live</span>
                <h3 className="mt-3 text-2xl font-bold md:text-3xl">{product.title}</h3>
                <p className="mt-3 leading-relaxed">{product.summary}</p>
                <p className="mt-4 text-soft"><span className="label">for:</span> {product.audience}</p>
                <div className="mt-auto flex flex-wrap gap-4 pt-8">
                  <a
                    href={whatsappLink(`Hi Abdishakoor, I'd like a demo of the ${product.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-signal"
                  >
                    Request a demo
                  </a>
                  <Link href={`/projects/${product.slug}`} className="btn">View details</Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <h3 className="mt-20 text-2xl font-bold">Earlier work</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {earlierWork.map((project) => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="btn flex-col items-stretch justify-start p-0">
              <Image
                src={project.images[0].src}
                alt=""
                width={600}
                height={400}
                sizes="(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw"
                className="aspect-3/2 w-full border-b-2 border-ink object-cover object-top"
              />
              <span className="p-4">{project.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
