import RevealOnView from "@/components/reveal-on-view"

export default function ExperienceList() {
  const items = [
    {
      role: "Data Analyst Intern",
      org: "Oatmeal AI (Startup)",
      period: "Jan 2025 – Present",
      bullets: [
        "Processed and analyzed real-time agricultural and climate data to generate actionable insights for farmers.",
        "Built Azure-based data pipelines, reducing processing time by 30% and enabling faster decision-making.",
        "Developed predictive models in Python (scikit-learn) to improve crop yield and weather forecast accuracy by 20%, while contributing to training of AI agents.",
        "Designed real-time Tableau dashboards and partnered with product teams to deploy AI-driven farming solutions, reducing reporting delays, cutting resource waste by 15%, and boosting efficiency.",
      ],
    },
    {
      role: "Data/Business Analyst",
      org: "OESON Private Limited",
      period: "Jun 2023 – Sep 2023",
      bullets: [
        "Conducted EDA in Python (Pandas, NumPy, Matplotlib) and automated data pipelines, improving course completion rates by 15% and reducing preprocessing time by 25%.",
        "Developed and optimized SQL queries and built interactive Tableau dashboards to track engagement, retention, and cohort performance.",
        "Delivered Excel reports and collaborated cross-functionally to integrate Tableau solutions, increasing dashboard adoption by 20%.",
      ],
    },
    {
      role: "Programmer Analyst",
      org: "Cognizant",
      period: "Feb 2022 – Oct 2022",
      bullets: [
        "Automated banking workflows using CRON jobs, reducing manual effort by 25%.",
        "Implemented automated payment history reports, increasing transparency and customer access by 40%.",
        "Optimized back-end code and validation processes, reducing BillPay expiry-related errors by 30%.",
      ],
    },
  ]

  return (
    <section aria-labelledby="experience-heading">
      <RevealOnView className="rounded-3xl border border-white/10 bg-neutral-900/60 p-6 sm:p-8">
        <h2 id="experience-heading" className="text-xl font-bold tracking-tight">
          Experience
        </h2>
        <ul className="mt-4 space-y-6">
          {items.map((item) => (
            <li key={`${item.role}-${item.org}`} className="rounded-2xl bg-black/30 p-4">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div className="text-base font-semibold">
                  {item.role} • {item.org}
                </div>
                <div className="text-sm text-white/60">{item.period}</div>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/75">
                {item.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </RevealOnView>
    </section>
  )
}
