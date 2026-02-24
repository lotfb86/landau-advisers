'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const industries = [
  {
    name: 'Manufacturing',
    description: 'Multi-facility performance optimization, lean operations, and supply chain excellence for manufacturers across the Pacific Northwest and beyond.',
    href: '/industries/manufacturing',
    stats: 'Pacific Northwest manufacturers',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1470&auto=format&fit=crop',
    imageAlt: 'Modern manufacturing facility',
  },
  {
    name: 'Healthcare',
    description: 'HR process design, culture development, and operational improvements for multi-location healthcare providers.',
    href: '/industries/healthcare',
    stats: 'Multi-location healthcare systems',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1453&auto=format&fit=crop',
    imageAlt: 'Healthcare facility',
  },
  {
    name: 'Transportation & Logistics',
    description: 'Strategic operations leadership for transportation companies including CEO-level management of international logistics subsidiaries.',
    href: '/about',
    stats: 'International logistics leadership',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1470&auto=format&fit=crop',
    imageAlt: 'Logistics and transportation operations',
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
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
            >
              {/* Background Image */}
              <div className="relative h-80">
                <Image
                  src={industry.image}
                  alt={industry.imageAlt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent" />
              </div>

              {/* Content overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-heading font-bold text-white mb-2">
                  {industry.name}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {industry.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-gold">
                    {industry.stats}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-gold opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
