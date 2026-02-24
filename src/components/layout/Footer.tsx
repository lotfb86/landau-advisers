import Link from 'next/link';
import { Phone, Mail, MapPin, Linkedin, ArrowUpRight } from 'lucide-react';
import Logo from '@/components/ui/Logo';

const footerLinks = {
  services: [
    { name: 'Operational Excellence', href: '/services/operational-excellence' },
    { name: 'Operations Turnaround', href: '/services/operations-turnaround' },
    { name: 'Leadership Development', href: '/services/leadership-development' },
    { name: 'Executive Coaching', href: '/services/executive-coaching' },
    { name: 'Management System Redesign', href: '/services/management-system-redesign' },
    { name: 'Training & Development', href: '/services/training-development' },
  ],
  company: [
    { name: 'About Robert Landau', href: '/about' },
    { name: 'Case Studies & Results', href: '/results' },
    { name: 'Insights & Articles', href: '/insights' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
  ],
  tools: [
    { name: 'ROI Calculator', href: '/tools/roi-calculator' },
    { name: 'Business Health Scorecard', href: '/tools/business-health-scorecard' },
    { name: 'Cost Savings Estimator', href: '/tools/cost-savings-estimator' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* CTA Band */}
      <div className="bg-crimson">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-white">
                Ready to Transform Your Business?
              </h2>
              <p className="mt-2 text-white/80 text-lg">
                Schedule a confidential strategy session. No obligation.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-crimson px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-6 text-gray-400 text-sm leading-relaxed">
              Portland-based management consulting firm helping organizations achieve operational excellence, develop leaders, and drive sustainable growth.
            </p>
            <div className="mt-6 space-y-3">
              <a href="tel:+15034751199" className="flex items-center gap-3 text-gray-300 hover:text-gold transition-colors text-sm">
                <Phone className="w-4 h-4 flex-shrink-0" />
                (503) 475-1199
              </a>
              <a href="mailto:robert@landauadvisers.com" className="flex items-center gap-3 text-gray-300 hover:text-gold transition-colors text-sm">
                <Mail className="w-4 h-4 flex-shrink-0" />
                robert@landauadvisers.com
              </a>
              <div className="flex items-center gap-3 text-gray-300 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                Portland, Oregon
              </div>
            </div>
            <div className="mt-6">
              <a
                href="https://www.linkedin.com/in/robertklandau/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-gold transition-colors text-sm"
              >
                <Linkedin className="w-5 h-5" />
                Connect on LinkedIn
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-gold mb-6">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-gold mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools Column */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-gold mb-6">Free Tools</h3>
            <ul className="space-y-3">
              {footerLinks.tools.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 p-4 bg-white/5 rounded-lg border border-white/10">
              <p className="text-sm text-gray-300 font-medium">Serving Portland &amp; the Pacific Northwest</p>
              <p className="text-xs text-gray-500 mt-1">With clients across North America</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Landau Advisers LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/sitemap.xml" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
