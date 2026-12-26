const experience = [
  {
    period: "Present",
    title: "Freelance developer",
    company: "Independent",
    text: "Building online shop, point of sale and WiFi billing software for small and medium businesses.",
  },
  {
    period: "2025",
    title: "Front-end developer",
    company: "M-Treat",
    href: "https://m-treat.com/",
    text: "Built and maintained responsive web apps, including sign-in and interface improvements.",
  },
  {
    period: "2024",
    title: "Computer science and IT instructor",
    company: "Blue Star Educational Centre",
    text: "Taught web development, graphic design and UI/UX, and mentored students on their projects.",
  },
  {
    period: "2023",
    title: "Technical intern and IT support",
    company: "Technical University of Mombasa",
    href: "https://www.tum.ac.ke/",
    text: "Installed network hardware, supported staff and students, and tested new websites.",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section scroll-mt-16">
      <div className="section-grid">
        <div className="section-head">
          <h2 className="section-title">Experience</h2>
        </div>
        <ol className="section-body">
          {experience.map((job) => (
            <li key={job.title} className="grid gap-2 border-b-2 border-ink py-6 first:pt-0 last:border-0 sm:grid-cols-[7rem_1fr]">
              <span className="label pt-1">{job.period}</span>
              <div>
                <h3 className="text-xl font-bold">{job.title}</h3>
                {job.href ? (
                  <a href={job.href} target="_blank" rel="noopener noreferrer" className="font-medium text-cobalt underline underline-offset-4">
                    {job.company}
                  </a>
                ) : (
                  <p className="font-medium">{job.company}</p>
                )}
                <p className="mt-2 max-w-xl leading-relaxed text-soft">{job.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
