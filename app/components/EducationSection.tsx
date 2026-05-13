import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolio';

export function EducationSection() {
  return (
    <section className="bg-[#0a0d0d] px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="section-kicker justify-center">Education</p>
          <h2 className="mt-5 font-serif text-5xl tracking-[-0.045em] text-[#f3f3ee]">Academic foundation.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {education.map((item) => (
            <article key={item.degree} className="border border-white/8 bg-white/[0.035] p-8">
              <GraduationCap className="text-[#a9c2ff]" size={26} />
              <h3 className="mt-6 text-2xl font-semibold text-[#f2f2ed]">{item.degree}</h3>
              <p className="mt-3 text-[#aeb3b8]">{item.school}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
