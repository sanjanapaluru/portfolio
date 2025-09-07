import RevealOnView from "@/components/reveal-on-view"

export default function EducationList() {
  const schools = [
    {
      name: "California State University, East Bay",
      details: "MS in Business Analytics • GPA: 3.4/4.0",
      location: "San Francisco, CA",
      period: "Jan 2024 – Present",
    },
    {
      name: "SRM Institute of Science and Technology",
      details: "B.Tech in Computer Science • GPA: 9.2/10",
      location: "Chennai, India",
      period: "2018 – 2022",
    },
  ]

  return (
    <section aria-labelledby="education-heading">
      <RevealOnView className="rounded-3xl border border-white/10 bg-neutral-900/60 p-6 sm:p-8">
        <h2 id="education-heading" className="text-xl font-bold tracking-tight">
          Education
        </h2>
        <ul className="mt-4 space-y-6">
          {schools.map((s) => (
            <li key={s.name} className="rounded-2xl bg-black/30 p-4">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div>
                  <div className="text-base font-semibold">{s.name}</div>
                  <div className="text-sm text-white/75">{s.details}</div>
                </div>
                <div className="text-right text-sm text-white/60">
                  <div>{s.location}</div>
                  <div>{s.period}</div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </RevealOnView>
    </section>
  )
}
