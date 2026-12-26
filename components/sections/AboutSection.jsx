const points = [
  { title: "Built around your work", text: "We start with how you sell, stock and bill today, then build to fit it." },
  { title: "Plain language", text: "You get clear answers about what the software does, without the jargon." },
  { title: "You talk to the builder", text: "No middlemen. The person you message is the person writing the code." },
];

export default function AboutSection() {
  return (
    <section id="about" className="section scroll-mt-16 bg-white">
      <div className="section-grid">
        <div className="section-head">
          <h2 className="section-title">About me</h2>
        </div>
        <div className="section-body">
          <p className="max-w-2xl text-xl leading-relaxed md:text-2xl">
            I studied computer science at Kenyatta University and have built web software for
            companies and taught others to build it. Now I work freelance, making tools that
            businesses use every day.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {points.map((point) => (
              <div key={point.title} className="border-t-4 border-cobalt pt-4">
                <h3 className="text-lg font-bold">{point.title}</h3>
                <p className="mt-2 leading-relaxed text-soft">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
