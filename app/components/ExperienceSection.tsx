import { ArrowUpRight, Briefcase } from 'lucide-react';
import { experience } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-[#0a0d0d] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="section-kicker">Experience</p>
            <h2 className="mt-5 font-serif text-5xl leading-tight tracking-[-0.045em] text-[#f3f3ee] sm:text-6xl">
              Built in production, refined through release.
            </h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-[#aeb3b8]">
            Focused Flutter work across production teams and freelance delivery, with ownership from feature UI through release support.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {experience.map((job) => (
            <article key={`${job.company}-${job.duration}`} className="border border-white/8 bg-white/[0.035] p-7 sm:p-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-3 text-[#a9c2ff]">
                    <Briefcase size={18} />
                    <p className="text-xs font-bold uppercase tracking-[0.22em]">{job.duration}</p>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-[#f2f2ed]">{job.role}</h3>
                  {job.link ? (
                    <a href={job.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-[#aeb3b8] transition hover:text-[#a9c2ff]">
                      {job.company}
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <p className="mt-2 text-[#aeb3b8]">{job.company}</p>
                  )}
                </div>
                {job.label && <span className="w-fit border border-[#a9c2ff]/25 px-3 py-1 text-xs uppercase tracking-[0.18em] text-[#a9c2ff]">{job.label}</span>}
              </div>
              <ul className="mt-7 grid gap-3 text-sm leading-7 text-[#b8bcbf]">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-3 h-px w-5 shrink-0 bg-[#a9c2ff]/70" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
