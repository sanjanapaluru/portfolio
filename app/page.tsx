import { ArrowRight } from "lucide-react"
import DotGridShader from "@/components/DotGridShader"

import ProjectCard from "@/components/project-card"
import AnimatedHeading from "@/components/animated-heading"
import RevealOnView from "@/components/reveal-on-view"
import ExperienceList from "@/components/experience-list"
import EducationList from "@/components/education-list"
import ResumeHighlights from "@/components/resume-highlights"

export default function Page() {
  const projects = [
    {
      title: "Customer Segmentation — RFM + K‑Means",
      subtitle: "Behavioral segmentation for targeted marketing",
      imageSrc: "/rfm-analysis-and-k-means-customer-segmentation-das.png",
      tags: ["Python", "Tableau", "SQL", "K‑Means"],
      href: "#customer-segmentation",
      priority: true,
      gradientFrom: "#0f172a",
      gradientTo: "#10b981",
    },
    {
      title: "Real‑Time Sensor Dashboard — Smart Alerts",
      subtitle: "Redfish API, Streamlit, Plotly, Slack alerts",
      imageSrc: "/real-time-sensor-dashboard-with-alerts-streamlit-p.png",
      tags: ["Streamlit", "Plotly", "API", "Docker"],
      href: "#sensor-dashboard",
      priority: false,
      gradientFrom: "#0b132b",
      gradientTo: "#2563eb",
    },
    {
      title: "Crop Recommendation System — Random Forest",
      subtitle: "92% accuracy with interactive recommendations",
      imageSrc: "/crop-recommendation-random-forest-analytics-dashbo.png",
      tags: ["Random Forest", "Python", "Tableau"],
      href: "#crop-recommendation",
      priority: false,
      gradientFrom: "#111827",
      gradientTo: "#10b981",
    },
  ]

  return (
    <main className="bg-neutral-950 text-white">
      {/* HERO: full-viewport row. Left is sticky; right scrolls internally. */}
      <section className="px-4 pt-4 pb-16 lg:pb-4">
        <div className="grid h-full grid-cols-1 gap-4 lg:grid-cols-[420px_1fr]">
          {/* LEFT: sticky and full height, no cut off */}
          <aside className="lg:sticky lg:top-4 lg:h-[calc(100svh-2rem)]">
            <RevealOnView
              as="div"
              intensity="hero"
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/60 p-6 sm:p-8"
              staggerChildren
            >
              {/* Texture background */}
              <div className="pointer-events-none absolute inset-0 opacity-5 mix-blend-soft-light">
                <DotGridShader />
              </div>
              <div>
                {/* Wordmark */}
                <div className="mb-8 flex items-center gap-2">
                  <div className="text-2xl font-extrabold tracking-tight">Sanjana Paluru </div>
                  <div className="h-2 w-2 rounded-full bg-white/60" aria-hidden="true" />
                </div>

                {/* Headline with intro blur effect */}
                <AnimatedHeading
                  className="text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl"
                  lines={["I turn data into decisions."]}
                />

                {/* Summary from resume */}
                <p className="mt-4 max-w-[42ch] text-lg text-white/70">
                  Aspiring Data Analyst with strong knowledge of Python, SQL, and machine learning techniques. Skilled
                  in data preprocessing, analysis, and visualization through academic projects, with a strong interest
                  in applying data-driven approaches to solve business challenges.
                </p>

                {/* CTAs */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={
                      "mailto:sanjanapaluruwork03@gmail.com?subject=Hello%20Sanjana%20%E2%80%94%20Portfolio%20Inquiry&body=Hi%20Sanjana%2C%0A%0AI%20found%20your%20portfolio%20and%20would%20love%20to%20connect%20about%20an%20opportunity.%0A%0ABest%2C%0A"
                    }
                    aria-label="Email Sanjana Paluru about a portfolio opportunity"
                    className="inline-flex items-center justify-center rounded-full bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
                  >
                    Email me
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>

                  <a
                    href="tel:+13412409434"
                    aria-label="Call Sanjana Paluru at +1 341 240 9434"
                    className="inline-flex items-center justify-center rounded-full bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white ml-3"
                  >
                    Call +1 (341) 240-9434
                  </a>

                  <a
                    href="https://www.linkedin.com/in/sanjana-paluru"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open LinkedIn profile for Sanjana Paluru"
                    className="inline-flex items-center justify-center rounded-full bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white ml-3"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/sanjanapaluru"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open GitHub profile for Sanjana Paluru"
                    className="inline-flex items-center justify-center rounded-full bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white ml-3"
                  >
                    GitHub
                  </a>
                </div>

                {/* Trusted by */}
                <div className="mt-10">
                  <p className="mb-3 text-xs font-semibold tracking-widest text-white/50">
                    ORGANIZATIONS I&apos;VE WORKED WITH
                  </p>
                  <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-2xl font-black text-white/25 sm:grid-cols-3">
                    <li>Oatmeal AI</li>
                    <li>OESON</li>
                    <li>Cognizant</li>
                    <li>{""}</li>
                    <li>{""}</li>
                    <li>{""}</li>
                  </ul>
                </div>
              </div>
            </RevealOnView>
          </aside>

          {/* RIGHT: simplified, no internal card or horizontal carousel */}
          <div className="space-y-4">
            {projects.map((p, idx) => (
              <ProjectCard
                key={p.title}
                title={p.title}
                subtitle={p.subtitle}
                imageSrc={p.imageSrc}
                tags={p.tags}
                href={p.href}
                priority={p.priority}
                gradientFrom={p.gradientFrom}
                gradientTo={p.gradientTo}
                imageContainerClassName="lg:h-full"
                containerClassName="lg:h-[calc(100svh-2rem)]"
                revealDelay={idx * 0.06}
              />
            ))}
            {/* Added resume-driven sections */}
            <ExperienceList />
            <EducationList />
            <ResumeHighlights />
          </div>
        </div>
      </section>
    </main>
  )
}
