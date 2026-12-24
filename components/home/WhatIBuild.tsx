import { Pill } from "@/components/ui/Pill";
import s from "./whatIBuild.module.css";

const capabilities = [
  {
    label: "Backend",
    icon: "m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
    title: "API design",
    description: "I build APIs that control who can see a record, edit it or approve a request.",
    symbol: "↗",
    caption: "API request",
    illustration: (
      <>
        <div className={s.route}><em>GET</em> /api/projects</div>
        <div className={s.result}>200 OK <span>42 ms</span></div>
        <pre>{JSON.stringify({ id: 128, name: "Timely" }, null, 2)}</pre>
      </>
    ),
  },
  {
    label: "Real time",
    icon: "M3 5a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0v14c0 4.6 18 4.6 18 0V5M3 12c0 4.6 18 4.6 18 0",
    title: "Live updates",
    description: "I connect chat and task boards with WebSockets so changes appear without a refresh.",
    symbol: "↯",
    caption: "Activity feed",
    illustration: (
      <>
        <div className={s.result}>Connected <span>Live</span></div>
        <div className={s.event}><i>MP</i><div>Task assigned<small>Just now</small></div></div>
        <div className={s.event}><i>SR</i><div>Comment added<small>2 minutes ago</small></div></div>
        <div className={s.event}><i>AK</i>Project created</div>
      </>
    ),
  },
  {
    label: "Infrastructure",
    icon: "M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5",
    title: "Deployments",
    description: "I package apps with Docker and automate testing and deployment on Linux servers.",
    symbol: "↑",
    caption: "Deployment",
    illustration: (
      <>
        <div className={s.route}>Production <em>Ready</em></div>
        <div className={s.step}>Run tests <span>18s</span></div>
        <div className={s.step}>Build image <span>42s</span></div>
        <div className={s.step}>Deploy <span>12s</span></div>
        <div className={s.step}>Health check <span>2s</span></div>
      </>
    ),
  },
  {
    label: "Frontend",
    icon: "M5 3h14q3 0 3 3v12q0 3-3 3H5q-3 0-3-3V6q0-3 3-3ZM2 9h20M9 9v12M6 6h1M10 6h1",
    title: "Responsive UI",
    description: "I build React and Next.js interfaces that work on phones, tablets and desktops.",
    symbol: "◫",
    caption: "Dashboard",
    illustration: (
      <>
        <div className={s.route}>Weekly tasks <span>7 days</span></div>
        <div className={s.chart}>
          {[46, 65, 40, 83, 100, 56, 32].map((height) => (
            <i key={height} style={{ height: `${height}%` }} />
          ))}
        </div>
        <div className={s.days}>M T W T F S S</div>
      </>
    ),
  },
];

export function WhatIBuild() {
  return (
    <section aria-labelledby="what-i-build">
      <header className="mb-4 flex flex-col gap-2 sm:mb-6 sm:gap-3 md:mb-8 md:flex-row md:items-center md:justify-between">
        <h2 id="what-i-build" className="text-h3-medium sm:text-h2-medium">
          What I build
        </h2>
        <p className="max-w-[47ch] text-body-sm-regular text-ink-soft md:w-[48%] lg:text-body-md-regular">
          I build tools that help teams manage projects, track loan applications
          and move data between systems.
        </p>
      </header>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 md:grid-cols-4 md:gap-2.5 lg:gap-4">
        {capabilities.map((item) => (
          <article key={item.label} className={s.panel}>
            <Pill icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={item.icon} />
              </svg>
            }>
              {item.label}
            </Pill>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className={s.crop} aria-hidden="true">
              <div className={s.sample}>
                <div className={s.top}><b>{item.symbol}</b>{item.caption}<span>•••</span></div>
                {item.illustration}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
