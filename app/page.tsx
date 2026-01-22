'use client';

import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Menu, X } from 'lucide-react';
import Image from 'next/image';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const fullName = 'Sudip Shrestha';
  const typingSpeed = 60;
  const deleteSpeed = 30;
  const pauseDuration = 1500;

  useEffect(() => {
    let timeout: string | number | NodeJS.Timeout | undefined;
    let isDeleting = false;
    let charIndex = 0;

    const animate = () => {
      if (!isDeleting) {
        if (charIndex < fullName.length) {
          setDisplayText(fullName.substring(0, charIndex + 1));
          charIndex++;
          timeout = setTimeout(animate, typingSpeed);
        } else {
          timeout = setTimeout(() => {
            isDeleting = true;
            animate();
          }, pauseDuration);
        }
      } else {
        if (charIndex > 0) {
          charIndex--;
          setDisplayText(fullName.substring(0, charIndex));
          timeout = setTimeout(animate, deleteSpeed);
        } else {
          isDeleting = false;
          timeout = setTimeout(animate, pauseDuration);
        }
      }
    };

    timeout = setTimeout(animate, typingSpeed);
    return () => clearTimeout(timeout);
  }, []);

  const experience = [
    {
      role: 'Flutter Developer',
      company: 'The Algorithm Squad',
      duration: '2023 - Present',
      description: 'Designed, developed, and maintained multiple production-ready Flutter applications following clean architecture. Implemented robust state management using Riverpod and Bloc. Integrated REST APIs, Supabase, and Firebase services. Optimized UI performance and animations across iOS and Android platforms. Key projects: Transform The Day, BoiaStories, Mindtok.',
    },
  ];

  const flutterProjects = [
    {
      title: 'Mindtok',
      description: 'Meditation & Mindfulness Mobile App focused on mental well-being and daily mindfulness practices.',
      image: '/mindtok_logo.png',
      tags: ['Flutter', 'Riverpod', 'Supabase', 'Rive'],
      links: [
        { platform: 'iOS', url: 'https://apps.apple.com/np/app/mindtok/id6749673041' },
        { platform: 'Android', url: 'https://play.google.com/store/apps/details?id=com.mindtok.app&pcampaignid=web_share' },
      ],
    },
    {
      title: 'Transform The Day',
      description: 'AI-Powered Marketing Application providing personalized recommendations and automated scheduling.',
      image: '/transformtheday_logo.png',
      tags: ['Flutter', 'Riverpod', 'Supabase', 'REST API'],
      links: [
        { platform: 'iOS', url: 'https://apps.apple.com/np/app/transform-the-day/id6599848959' },
        { platform: 'Android', url: 'https://play.google.com/store/apps/details?id=transform.the.day&pcampaignid=web_share' },
      ],
    },
    {
      title: 'BoiaStories',
      description: 'iOS Video Editing App for Content Creators with advanced UI flows and video features.',
      image: '/bioa_logo.png',
      tags: ['Flutter', 'Riverpod', 'Supabase'],
      links: [
        { platform: 'iOS', url: 'https://apps.apple.com/np/app/boia-stories/id6450309212' },
      ],
    },
    {
      title: 'Seifguard',
      description: 'App Blocking and Child Control Application designed to maintain digital wellness and manage addiction by blocking unwanted apps.',
      image: '/seif_logo.png',
      tags: ['Flutter', 'Firebase', 'DeviceInfo', 'Usage Stats'],
      links: [
        { platform: 'Android', url: 'https://play.google.com/store/apps/details?id=com.seifguard.app&pcampaignid=web_share' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="text-2xl font-bold text-accent hover:opacity-80 transition-opacity">
              <span className="inline-block min-w-fit">{displayText}</span>
              <span className="animate-pulse ml-0.5 inline-block">|</span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              <a href="#about" className="text-sm hover:text-accent transition-colors">About</a>
              <a href="#experience" className="text-sm hover:text-accent transition-colors">Experience</a>
              <a href="#projects" className="text-sm hover:text-accent transition-colors">Projects</a>
              <a href="#contact" className="text-sm hover:text-accent transition-colors">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <a href="#about" className="block px-4 py-2 hover:text-accent transition-colors text-sm">About</a>
              <a href="#experience" className="block px-4 py-2 hover:text-accent transition-colors text-sm">Experience</a>
              <a href="#projects" className="block px-4 py-2 hover:text-accent transition-colors text-sm">Projects</a>
              <a href="#contact" className="block px-4 py-2 hover:text-accent transition-colors text-sm">Contact</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Sudip Shrestha
              </h1>
              <p className="text-xl text-accent mt-2">Flutter Developer</p>
            </div>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Flutter Developer with 2+ years of professional experience building high-quality, scalable, and user-centric mobile applications. Strong expertise in clean architecture, state management, and modern development practices.
            </p>
            <div className="flex flex-wrap gap-4 pt-6 text-sm">
              <span>📍 Kathmandu, Nepal</span>
              <span>📞 +977 9867254064</span>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="relative w-100 h-100 md:w-120 md:h-120">
              <div className="absolute inset-0 bg-gradient-to-br from-accent to-accent/20 rounded-full blur-2xl opacity-30 animate-pulse" />
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-accent/30 shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                <Image
                  src="/sudip.jpg"
                  alt="Sudip Shrestha"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30 border-y border-border">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-start">
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold mb-6">About</h2>
              <p className="text-foreground/70 leading-relaxed mb-6">
                Flutter Developer with 2+ years of professional experience building high-quality, scalable, and user-centric mobile applications. Strong expertise in Flutter, Riverpod, Supabase, Firebase, and modern state management techniques. Proven ability to collaborate with cross-functional teams, translate complex requirements into intuitive UI/UX, and deliver performant applications. Passionate about clean architecture, maintainable code, and creating meaningful digital experiences.
              </p>
              <h3 className="text-lg font-semibold mb-4">Technical Skills</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-foreground/60 mb-2 font-medium">Languages</p>
                  <p className="text-foreground/70">Dart, Python, HTML, CSS, JavaScript</p>
                </div>
                <div>
                  <p className="text-sm text-foreground/60 mb-2 font-medium">Frameworks & SDKs</p>
                  <p className="text-foreground/70">Flutter, React, Flask, .NET</p>
                </div>
                <div>
                  <p className="text-sm text-foreground/60 mb-2 font-medium">State Management</p>
                  <p className="text-foreground/70">Riverpod, Bloc</p>
                </div>
                <div>
                  <p className="text-sm text-foreground/60 mb-2 font-medium">Backend & Databases</p>
                  <p className="text-foreground/70">Firebase, Supabase, MySQL, MongoDB</p>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative w-120 h-120 ">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-accent/10 rounded-2xl blur-xl opacity-40" />
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-3 border-accent/40 shadow-xl transform rotate-2 hover:-rotate-2 transition-transform duration-500">
                  <Image
                    src="/sudeep-about.jpg"
                    alt="Sudip Shrestha"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Experience</h2>
        <div className="space-y-8">
          {experience.map((job, idx) => (
            <div key={idx} className="border-l-2 border-accent/30 pl-6 pb-8 last:pb-0">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-accent">{job.role}</h3>
                  <a href="https://algorithmsquad.com/" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-accent transition-colors flex items-center gap-2 group">
                    {job.company}
                    <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </div>
                <span className="text-sm text-foreground/60 md:text-right">{job.duration}</span>
              </div>
              <p className="text-foreground/70 leading-relaxed mt-3">{job.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {flutterProjects.map((project, idx) => (
            <div
              key={idx}
              className="group overflow-hidden rounded-lg border border-border hover:border-accent/50 transition-all duration-300"
            >
              <div className="relative w-full h-64 bg-muted overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 bg-card space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-foreground/60 mb-4">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-3 py-1 bg-accent/10 text-accent rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.links && project.links.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-border/50">
                    {project.links.map((link) => (
                      <a
                        key={link.platform}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-accent/10 text-accent hover:bg-accent/20 rounded transition-colors"
                      >
                        {link.platform}
                        <ExternalLink size={12} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30 border-t border-border">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div>
            <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
            <p className="text-foreground/70">
              Interested in discussing a project or collaboration? Get in touch.
            </p>
          </div>

          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="mailto:nwrsudeep@gmail.com"
              className="px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity font-medium flex items-center gap-2"
            >
              <Mail size={20} />
              Email
            </a>
            <a
              href="https://github.com/Fr1day111"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-accent text-accent rounded-lg hover:bg-accent/10 transition-colors font-medium flex items-center gap-2"
            >
              <Github size={20} />
              GitHub
            </a>
          </div>

          <div className="flex justify-center gap-6 pt-4">
            <a href="https://sudipshrestha111.com.np" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-accent transition-colors" title="Portfolio">
              🌐
            </a>
            <a href="https://www.linkedin.com/in/sudip-shrestha-454876240/" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-accent transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/Fr1day111" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-accent transition-colors">
              <Github size={24} />
            </a>
            <a href="mailto:nwrsudeep@gmail.com" className="text-foreground/60 hover:text-accent transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-border text-center text-foreground/50 text-sm">
        <p>Sudip Shrestha © 2024 | Portfolio built with Next.js & React</p>
      </footer>
    </div>
  );
}
