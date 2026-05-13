'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Download } from 'lucide-react';
import { stats } from '../data/portfolio';

export function HeroSection() {
  const [isPhotoHovered, setIsPhotoHovered] = useState(false);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-24 pt-32 sm:px-8 lg:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(51,111,131,0.34),transparent_34%),linear-gradient(180deg,rgba(12,16,16,0.15),#0c1010_86%)]" />
      <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(169,194,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(169,194,255,0.08)_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="absolute left-1/2 top-36 h-[520px] w-[900px] -translate-x-1/2 rounded-full border border-[#a9c2ff]/10 bg-[radial-gradient(ellipse_at_center,rgba(16,89,108,0.28),transparent_68%)] blur-2xl" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-4xl">
          <p className="mb-8 text-xs font-bold uppercase tracking-[0.55em] text-[#a9c2ff]">Flutter Developer</p>
          <h1 className="text-[clamp(3rem,7vw,6.6rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-[#f3f3ee]">
            Sudip Shrestha.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#b8bcbf]">
            I am Sudip Shrestha, a Flutter developer with 2+ years of hands-on experience shipping Android and iOS apps with clean architecture, responsive interfaces, and production-ready integrations.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="/Sudip_Shrestha_CV.pdf" download className="group inline-flex items-center justify-center gap-3 bg-[#a9c2ff] px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[#0b2244] transition hover:bg-[#c7d7ff]">
              Download CV
              <Download size={18} className="transition group-hover:translate-y-0.5" />
            </a>
          </div>

          <div className="mt-14 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="border-l border-[#a9c2ff]/35 pl-4">
                <p className="font-serif text-3xl text-[#f2f2ed]">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#8e949d]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="relative mx-auto w-full max-w-[520px] lg:ml-auto"
          onMouseEnter={() => setIsPhotoHovered(true)}
          onMouseLeave={() => setIsPhotoHovered(false)}
        >
          <div className="absolute -right-5 -top-5 h-28 w-28 border-r border-t border-[#a9c2ff]/45" />
          <div className="absolute -bottom-5 -left-5 h-28 w-28 border-b border-l border-[#a9c2ff]/45" />
          <div className={`relative overflow-hidden border border-white/10 bg-[#151918] shadow-2xl shadow-black/40 transition duration-500 ease-out ${
            isPhotoHovered ? '-rotate-1 scale-[1.015] border-[#a9c2ff]/45' : ''
          }`}>
            <Image
              src="/sudip.jpg"
              alt="Sudip Shrestha"
              width={720}
              height={900}
              priority
              className={`aspect-[4/5] h-auto w-full object-cover contrast-110 transition duration-500 ${
                isPhotoHovered ? 'saturate-110' : 'grayscale saturate-50'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c1010]/55 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
