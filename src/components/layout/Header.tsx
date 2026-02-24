'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';

const navigation = [
  {
    name: 'Services',
    href: '/services',
    children: [
      { name: 'Operational Excellence', href: '/services/operational-excellence' },
      { name: 'Operations Turnaround', href: '/services/operations-turnaround' },
      { name: 'Leadership Development', href: '/services/leadership-development' },
      { name: 'Executive Coaching', href: '/services/executive-coaching' },
      { name: 'Management System Redesign', href: '/services/management-system-redesign' },
      { name: 'Training & Development', href: '/services/training-development' },
    ],
  },
  {
    name: 'Industries',
    href: '/industries',
    children: [
      { name: 'Manufacturing', href: '/industries/manufacturing' },
      { name: 'Healthcare', href: '/industries/healthcare' },
    ],
  },
  { name: 'Results', href: '/results' },
  { name: 'Tools', href: '/tools' },
  { name: 'Insights', href: '/insights' },
  { name: 'About', href: '/about' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Logo variant={isScrolled ? 'dark' : 'light'} />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    isScrolled
                      ? 'text-charcoal hover:text-crimson hover:bg-gray-light'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.name}
                  {item.children && <ChevronDown className="w-3 h-3" />}
                </Link>

                {item.children && openDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-fade-in">
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-charcoal hover:bg-gray-light hover:text-crimson transition-colors"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+15034751199"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                isScrolled ? 'text-navy hover:text-crimson' : 'text-white/80 hover:text-white'
              }`}
            >
              <Phone className="w-4 h-4" />
              (503) 475-1199
            </a>
            <Button href="/contact" size="sm">
              Schedule a Strategy Session
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-2 rounded-lg ${isScrolled ? 'hover:bg-gray-100 text-charcoal' : 'hover:bg-white/10 text-white'}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 animate-fade-in">
            <nav className="pt-4 space-y-1">
              {navigation.map((item) => (
                <div key={item.name}>
                  <Link
                    href={item.href}
                    className="block px-4 py-3 text-base font-medium text-charcoal hover:bg-gray-light rounded-lg"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.children && (
                    <div className="pl-6 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-slate hover:text-crimson"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <div className="mt-4 px-4 space-y-3">
              <a
                href="tel:+15034751199"
                className="flex items-center gap-2 text-sm font-medium text-navy"
              >
                <Phone className="w-4 h-4" />
                (503) 475-1199
              </a>
              <Button href="/contact" className="w-full">
                Schedule a Strategy Session
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
