'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Settings, TrendingUp, Users, Target, Layers, GraduationCap } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const services = [
  {
    icon: Settings,
    title: 'Operational Excellence',
    description: 'Streamline processes, eliminate waste, and build systems that deliver consistent results across your entire organization.',
    href: '/services/operational-excellence',
  },
  {
    icon: TrendingUp,
    title: 'Operations Turnaround',
    description: 'Rapid performance intervention for struggling operations. Diagnose root causes and implement immediate improvements.',
    href: '/services/operations-turnaround',
  },
  {
    icon: Users,
    title: 'Leadership Development',
    description: 'Build a pipeline of capable leaders who can drive strategy, inspire teams, and navigate change.',
    href: '/services/leadership-development',
  },
  {
    icon: Target,
    title: 'Executive Coaching',
    description: 'One-on-one coaching for senior executives to sharpen decision-making, expand influence, and accelerate results.',
    href: '/services/executive-coaching',
  },
  {
    icon: Layers,
    title: 'Management System Redesign',
    description: 'Redesign your management operating system to align strategy, structure, and execution for peak performance.',
    href: '/services/management-system-redesign',
  },
  {
    icon: GraduationCap,
    title: 'Training & Development',
    description: 'Custom training programs that build real capabilities in your workforce — not just check boxes.',
    href: '/services/training-development',
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 md:py-28 bg-white relative">
      {/* Subtle background image */}
      <div className="absolute inset-0 opacity-[0.03]">
        <Image
          src="https://images.unsplash.com/photo-1497215842964-222b430dc094?q=80&w=2070&auto=format&fit=crop"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="What We Do"
          title="Services That Drive Real Results"
          description="We don't just advise — we roll up our sleeves, work alongside your team, and implement solutions that stick."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <Link
              key={service.title}
              href={service.href}
              className="group relative p-8 rounded-2xl border border-gray-200 hover:border-crimson/30 hover:shadow-2xl transition-all duration-300 bg-white hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Top gradient accent on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-crimson to-gold rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-navy/5 to-crimson/5 flex items-center justify-center group-hover:from-crimson/10 group-hover:to-gold/10 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-navy group-hover:text-crimson transition-colors duration-300" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-crimson transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <h3 className="text-xl font-heading font-bold text-navy mb-3 group-hover:text-crimson transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-slate text-sm leading-relaxed">{service.description}</p>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-crimson font-semibold hover:gap-3 transition-all duration-300"
          >
            View All Services
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
