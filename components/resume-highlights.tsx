import { Badge } from "@/components/ui/badge"
import RevealOnView from "@/components/reveal-on-view"

export default function ResumeHighlights() {
  const skills = [
    // Programming
    "Python",
    "R",
    "SQL",
    "MySQL",
    "PostgreSQL",
    // Analysis & ML
    "EDA",
    "Statistical Modeling",
    "Predictive Modeling",
    "Optimization",
    "Data Cleaning",
    "Data Mining",
    "Regression",
    "Classification",
    "Clustering (K-Means, KNN)",
    "Random Forest",
    "Boosting",
    "Time Series",
    "Scikit-learn",
    // Visualization
    "Tableau",
    "Matplotlib",
    "Plotly",
    "Excel",
    "Google Analytics",
    // Data Eng & Big Data
    "ETL",
    "Web Scraping (BeautifulSoup, Scrapy)",
    "Data Warehousing",
    "SQL Optimization",
    "Spark",
    "Hadoop",
    "Hive",
    "Pig",
    // Tools & Cloud
    "Jupyter",
    "VS Code",
    "Git",
    "AWS",
    "Azure",
    // Soft Skills
    "Project Planning",
    "Portfolio Management",
    "Communication",
    "Leadership",
    "Teamwork",
    "Collaboration",
    "Adaptability",
  ]

  const publications = [
    {
      title: "An Innovative Framework for the Recognition of Human Activity in Smart Healthcare",
      venue: "International Journal of Health Sciences",
      date: "May 2022",
      doi: "10.53730/ijhs.v6nS2.7058",
    },
  ]

  const certifications = [
    "Microsoft Technology Associate — Database Fundamentals",
    "Python Programming Certification — Remark Skills",
  ]

  const achievements = [
    "Axiado Corporation Hackathon 2025 — Participant: Built a real-time system health monitoring dashboard using the Redfish API.",
    "Datathon 1.0 — Winner: Developed a Crop Recommendation System with ML and an interactive Tableau dashboard.",
    "LG Innovation Festival — Collaborator: Designed solutions for sustainability and social good.",
    "Snowflake Developer Day — Participant: Hands-on experience with cloud data platforms and Snowflake.",
  ]

  return (
    <section aria-labelledby="highlights-heading">
      <RevealOnView className="rounded-3xl border border-white/10 bg-neutral-900/60 p-6 sm:p-8">
        <h2 id="highlights-heading" className="text-xl font-bold tracking-tight">
          Highlights
        </h2>

        {/* Skills */}
        <div className="mt-5">
          <h3 className="text-sm font-semibold tracking-wide text-white/70">Technical & Soft Skills</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map((s) => (
              <Badge key={s} variant="secondary" className="bg-black/50 text-white border-white/20 backdrop-blur-sm">
                {s}
              </Badge>
            ))}
          </div>
        </div>

        {/* Publications */}
        <div className="mt-6">
          <h3 className="text-sm font-semibold tracking-wide text-white/70">Publications</h3>
          <ul className="mt-2 space-y-2 text-sm text-white/80">
            {publications.map((p) => (
              <li key={p.doi}>
                <span className="font-medium">{p.title}</span>. {p.venue}, {p.date}.{" "}
                <a
                  href={`https://doi.org/${p.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  aria-label={`Open DOI ${p.doi} in a new tab`}
                >
                  DOI: {p.doi}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Certifications */}
        <div className="mt-6">
          <h3 className="text-sm font-semibold tracking-wide text-white/70">Certifications</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/80">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        {/* Achievements */}
        <div className="mt-6">
          <h3 className="text-sm font-semibold tracking-wide text-white/70">Achievements</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/80">
            {achievements.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
      </RevealOnView>
    </section>
  )
}
