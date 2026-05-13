import type { MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '../data/portfolio';

type NavbarProps = {
  activeSection: string;
  isMenuOpen: boolean;
  onMenuToggle: () => void;
  onNavClick: (event: MouseEvent<HTMLAnchorElement>, label: string, href: string) => void;
};

export function Navbar({ activeSection, isMenuOpen, onMenuToggle, onNavClick }: NavbarProps) {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#0c1010]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#home" onClick={(event) => onNavClick(event, 'Home', '#home')} className="font-serif text-2xl font-bold tracking-[-0.04em] text-[#f2f2ed] sm:text-3xl">
          SUDIP SHRESTHA
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => onNavClick(event, item.label, item.href)}
              className={`relative text-sm text-[#a8adb7] transition-colors hover:text-[#f2f2ed] ${
                activeSection === item.label ? 'text-[#a9c2ff]' : ''
              }`}
            >
              {item.label}
              {activeSection === item.label && <span className="absolute -bottom-3 left-0 h-0.5 w-full bg-[#a9c2ff]" />}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={onMenuToggle}
          className="inline-flex h-11 w-11 items-center justify-center border border-white/10 text-[#f2f2ed] lg:hidden"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-white/8 bg-[#0c1010] px-5 py-5 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={(event) => onNavClick(event, item.label, item.href)} className="text-lg text-[#d7d9d5]">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
