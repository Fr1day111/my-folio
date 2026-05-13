import { Globe, MapPin, Phone } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="border-t border-white/8 px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="section-kicker">About</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#f3f3ee] sm:text-5xl">
              I build clean mobile apps that feel easy to use.
            </h2>
          </div>
          <div className="grid gap-7">
            <p className="max-w-3xl text-lg leading-8 text-[#c8cbc9]">
              I am a Flutter developer based in Kathmandu. I work on Android and iOS apps, from building screens and user flows to connecting APIs, fixing bugs, and preparing releases.
            </p>
            <p className="max-w-3xl leading-8 text-[#aeb3b8]">
              I like simple interfaces, readable code, and apps that stay smooth in real use. Most of my work has been around wellness, AI tools, creator apps, digital safety, and location-based features.
            </p>
            <div className="grid gap-4 text-sm text-[#aeb3b8] sm:grid-cols-3">
              <span className="inline-flex items-center gap-2"><MapPin size={16} /> Kathmandu, Nepal</span>
              <span className="inline-flex items-center gap-2"><Phone size={16} /> +977 9867254064</span>
              <a href="https://sudipshrestha111.com.np" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-[#a9c2ff]">
                <Globe size={16} /> Portfolio
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
