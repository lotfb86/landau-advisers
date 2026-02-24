'use client';

import { Search, Lightbulb, Rocket, BarChart3 } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Diagnose',
    description: 'Deep dive into your operations, culture, and financials to uncover the real barriers to performance.',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Design',
    description: 'Develop a tailored strategy built around your unique challenges, culture, and goals — not a cookie-cutter playbook.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Implement',
    description: 'Work alongside your team to execute the plan. We don\'t hand you a binder and disappear — we get it done with you.',
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Sustain',
    description: 'Build internal capabilities and systems that keep delivering results long after our engagement ends.',
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20 md:py-28 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Process"
          title="How We Work With You"
          description="A collaborative, results-driven approach that respects your culture while pushing for transformational outcomes."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-px bg-gradient-to-r from-crimson/30 to-transparent" />
              )}

              <div className="relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl font-heading font-bold text-crimson/20">{step.number}</span>
                  <div className="w-12 h-12 rounded-full bg-crimson/10 flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-crimson" />
                  </div>
                </div>
                <h3 className="text-xl font-heading font-bold text-navy mb-3">{step.title}</h3>
                <p className="text-slate text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
