'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const principles = [
  {
    number: '01',
    title: 'We Get in the Trenches',
    description: 'Great consulting means working alongside your team, not watching from the sidelines. We implement — we don\'t just advise.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1287&auto=format&fit=crop',
    imageAlt: 'Team collaboration in modern workspace',
  },
  {
    number: '02',
    title: 'Tailored, Never Cookie-Cutter',
    description: 'Every organization has a unique culture, history, and set of challenges. We tailor our approach to fit your reality — not a pre-made playbook.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1470&auto=format&fit=crop',
    imageAlt: 'Strategic planning session with team',
  },
  {
    number: '03',
    title: 'Results That Last',
    description: 'We build internal capabilities so your improvements sustain long after the engagement ends. The goal is independence, not dependency.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1415&auto=format&fit=crop',
    imageAlt: 'Business growth and analytics dashboard',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-navy relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-crimson/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[80px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Approach"
          title="What Makes Us Different"
          description="We've saved our clients more than $100 million by closing the gap between strategy and execution."
          dark
        />

        <div className="grid md:grid-cols-3 gap-8">
          {principles.map((principle) => (
            <div
              key={principle.number}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-gold/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={principle.image}
                  alt={principle.imageAlt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="text-4xl font-heading font-bold text-gold/40">{principle.number}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-white mb-3">{principle.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{principle.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/results" variant="outline" className="border-white/30 text-white hover:bg-white hover:text-navy">
            See Our Client Results
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
