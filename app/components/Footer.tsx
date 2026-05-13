import { Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/6 bg-[#0b0e0e] px-5 py-12 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-4xl font-bold tracking-[-0.08em] text-[#f0f0ea]">SUDIP.SHRESTHA</p>
          <p className="mt-4 max-w-md text-[#9da3a8]">
            Building polished mobile experiences with product thinking and clean implementation.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-[#b8bcbf]">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-[#a9c2ff]"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-[#a9c2ff]"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href="mailto:nwrsudeep@gmail.com"
            className="inline-flex items-center gap-2 transition hover:text-[#a9c2ff]"
          >
            <Mail className="h-4 w-4" />
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
