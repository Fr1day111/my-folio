'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';

export function ContactSection() {
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [contactStatusMessage, setContactStatusMessage] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleContactChange = (field: keyof typeof contactForm, value: string) => {
    setContactForm((current) => ({ ...current, [field]: value }));
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactStatus('sending');
    setContactStatusMessage('Sending your message...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactForm),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Unable to send message right now.');
      }

      setContactStatus('sent');
      setContactStatusMessage('Message sent. I will get back to you soon.');
      setContactForm({ name: '', email: '', message: '' });
    } catch (error) {
      setContactStatus('error');
      setContactStatusMessage(
        error instanceof Error ? error.message : 'Unable to send message right now.',
      );
    }
  };

  return (
    <section id="contact" className="px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="section-kicker">Contact</p>
          <h2 className="mt-5 text-6xl font-bold leading-[0.95] tracking-[-0.07em] text-[#f3f3ee] sm:text-7xl lg:text-8xl">
            Let&apos;s build <span className="text-[#a9c2ff]">something</span> together.
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-8 text-[#b8bcbf]">
            Currently available for selected freelance opportunities, mobile app builds, UI polish,
            and technical collaborations.
          </p>

          <div className="mt-16 space-y-8">
            <div>
              <p className="section-kicker">Contact Details</p>
              <a
                href="mailto:nwrsudeep@gmail.com"
                className="mt-5 inline-block text-3xl font-semibold tracking-[-0.04em] text-[#f2f2ed] transition hover:text-[#a9c2ff] sm:text-4xl"
              >
                nwrsudeep@gmail.com
              </a>
              <p className="mt-4 text-[#aeb3b8]">+977 9867254064</p>
            </div>

            <div>
              <p className="section-kicker">Social Channels</p>
              <div className="mt-5 flex flex-wrap gap-6 text-[#d5d8dc]">
                {[
                  { label: 'LinkedIn', href: 'https://linkedin.com' },
                  { label: 'GitHub', href: 'https://github.com' },
                  { label: 'Portfolio', href: 'https://nwrsudeep.github.io/portfolio/' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition hover:text-[#a9c2ff]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleContactSubmit}
          className="border border-white/8 bg-white/[0.035] p-7 sm:p-10"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="section-kicker">Your Name</span>
              <input
                value={contactForm.name}
                onChange={(event) => handleContactChange('name', event.target.value)}
                required
                placeholder="John Doe"
                className="mt-4 h-14 w-full border border-white/10 bg-[#1b1d1d] px-5 text-[#f3f3ee] outline-none transition placeholder:text-[#61656a] focus:border-[#a9c2ff]"
              />
            </label>

            <label className="block">
              <span className="section-kicker">Email Address</span>
              <input
                value={contactForm.email}
                onChange={(event) => handleContactChange('email', event.target.value)}
                required
                type="email"
                placeholder="john@example.com"
                className="mt-4 h-14 w-full border border-white/10 bg-[#1b1d1d] px-5 text-[#f3f3ee] outline-none transition placeholder:text-[#61656a] focus:border-[#a9c2ff]"
              />
            </label>
          </div>

          <label className="mt-8 block">
            <span className="section-kicker">Message</span>
            <textarea
              value={contactForm.message}
              onChange={(event) => handleContactChange('message', event.target.value)}
              required
              placeholder="Tell me about your project..."
              className="mt-4 min-h-44 w-full resize-none border border-white/10 bg-[#1b1d1d] px-5 py-5 text-[#f3f3ee] outline-none transition placeholder:text-[#61656a] focus:border-[#a9c2ff]"
            />
          </label>

          <button
            type="submit"
            disabled={contactStatus === 'sending'}
            className="mt-9 inline-flex h-16 w-full items-center justify-center gap-3 bg-[#a9c2ff] px-8 text-xl font-semibold tracking-[-0.03em] text-[#07152e] transition hover:bg-[#c7d7ff] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {contactStatus === 'sending' ? 'Sending...' : 'Send Message'}
            <Send className="h-5 w-5" />
          </button>

          {contactStatusMessage ? (
            <p
              className={`mt-5 text-sm ${
                contactStatus === 'error' ? 'text-red-300' : 'text-[#a9c2ff]'
              }`}
            >
              {contactStatusMessage}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
