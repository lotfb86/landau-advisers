'use client';

import Link from 'next/link';
import { Factory, HeartPulse, Truck, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const industries = [
  {
    icon: Factory,
    name: 'Manufacturing',
    description: 'Multi-facility performance optimization, lean operations, and supply chain excellence for manufacturers across the Pacific Northwest and beyond.',
    href: '/industries/manufacturing',
    stats: '40+ manufacturing engagements',
  },
  {
    icon: HeartPulse,
    name: 'Healthcare',
    description: 'HR process design, culture development, and operational improvements for multi-location healthcare providers.',
    href: '/industries/healthcare',
    stats: 'Multi-location healthcare systems',
  },
  {
    icon: Truck,
    name: 'Transportation & Logistics',
    description: 'Strategic operations leadership for transportation companies including CEO-level management of international logistics subsidiaries.',
    href: '/about',
    stats: 'International logistics leadership',
  },
];

export default function IndustriesSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Industries"
          title="Deep Expertise Where It Matters"
          description="We bring industry-specific knowledge to every engagement — not generic frameworks."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {industries.map((industry) => (
            <Link
              key={industry.name}
              href={industry.href}
              className="group relative bg-gray-light rounded-2xl p-8 hover:bg-navy transition-all duration-500 overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-crimson/10 group-hover:bg-white/10 flex items-center justify-center mb-6 transition-colors duration-500">
                  <industry.icon className="w-8 h-8 text-crimson group-hover:text-gold transition-colors duration-500" />
                </div>

                <h3 className="text-2xl font-heading font-bold text-navy group-hover:text-white mb-3 transition-colors duration-500">
                  {industry.name}
                </h3>

                <p className="text-slate group-hover:text-gray-300 text-sm leading-relaxed mb-6 transition-colors duration-500">
                  {industry.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-crimson group-hover:text-gold transition-colors duration-500">
                    {industry.stats}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-gold transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
