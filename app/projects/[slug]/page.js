import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allProjects } from "@/lib/projects";
import { whatsappLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

function findProject(slug) {
  return allProjects.find((project) => project.slug === slug);
}

export function generateMetadata({ params }) {
  const project = findProject(params.slug);
  if (!project) return {};
  return { title: `${project.title} | Abdishakoor Hassan`, description: project.summary };
}

export default function ProjectPage({ params }) {
  const project = findProject(params.slug);
  if (!project) notFound();

  return (
    <main className="wrap py-12 md:py-16">
      <Link href="/#work" className="font-medium underline underline-offset-4">Back to all work</Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-4xl font-extrabold md:text-6xl">{project.title}</h1>
          <p className="mt-5 max-w-xl text-xl leading-relaxed text-soft">{project.summary}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={whatsappLink(
                project.features
                  ? `Hi Abdishakoor, I'd like a demo of the ${project.title}.`
                  : `Hi Abdishakoor, I'm interested in something like your ${project.title}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-signal"
            >
              {project.features ? "Request a demo" : "Ask about this"}
            </a>
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn">Open live site</a>
            )}
            {project.code && (
              <a href={project.code} target="_blank" rel="noopener noreferrer" className="btn">View code</a>
            )}
          </div>
        </div>

        <aside className="card self-start p-6 lg:col-span-5">
          <h2 className="text-lg font-bold">Who it&apos;s for</h2>
          <p className="mt-2 leading-relaxed">{project.audience}</p>
          {project.features && (
            <>
              <h2 className="mt-6 text-lg font-bold">What it does</h2>
              <ul className="mt-2 list-[square] space-y-2 pl-5">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>

      <div className="mt-14 space-y-10">
        {project.images.map((image) => (
          <figure key={image.src} className="card">
            <Image src={image.src} alt={image.alt} width={1600} height={1000} sizes="(min-width: 1152px) 1088px, 100vw" className="h-auto w-full" />
            <figcaption className="label border-t-2 border-ink px-4 py-3">{image.alt}</figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
