import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { projects } from '../data/portfolio';

export function ProjectsSection() {
  return (
    <section id="projects" className="px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="section-kicker">Selected Work</p>
            <h2 className="mt-5 font-serif text-5xl leading-tight tracking-[-0.045em] text-[#f3f3ee] sm:text-6xl">
              Apps built for real users.
            </h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-[#aeb3b8]">
            A collection of shipped mobile products across wellness, AI productivity, creator tools, safety, and outdoor coordination.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`group relative min-h-[410px] overflow-hidden border border-white/10 bg-[#111615] ${
                index < 2 ? 'lg:col-span-6' : 'lg:col-span-4'
              }`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(169,194,255,0.16),transparent_38%)] opacity-0 transition group-hover:opacity-100" />
              <div className="relative flex h-full min-h-[410px] flex-col justify-between p-7 sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#a9c2ff]">{project.meta}</p>
                    <h3 className="mt-4 font-serif text-4xl leading-none tracking-[-0.045em] text-[#f2f2ed] sm:text-5xl">{project.title}</h3>
                    <p className="mt-3 text-sm font-medium text-[#c9d6ff]">{project.subtitle}</p>
                  </div>
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden border border-white/10 bg-white/[0.04]">
                    {project.image ? (
                      <Image src={project.image} alt={project.title} width={80} height={80} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-serif text-4xl text-[#a9c2ff]">H</div>
                    )}
                  </div>
                </div>

                <div>
                  <p className="max-w-2xl text-sm leading-7 text-[#b8bcbf]">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#aeb3b8]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.links.length > 0 && (
                    <div className="mt-7 flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.platform}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#a9c2ff] transition hover:text-[#f2f2ed]"
                        >
                          {link.platform}
                          <ExternalLink size={14} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
