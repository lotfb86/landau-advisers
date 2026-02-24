'use client';

import Link from 'next/link';
import { Calculator, ClipboardCheck, PiggyBank, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const tools = [
  {
    icon: Calculator,
    name: 'ROI Calculator',
    description: 'Estimate the return on investment from engaging a management consultant for your business.',
    href: '/tools/roi-calculator',
    color: 'from-crimson to-crimson-dark',
  },
  {
    icon: ClipboardCheck,
    name: 'Business Health Scorecard',
    description: 'Take a 2-minute assessment of your business across 6 critical performance dimensions.',
    href: '/tools/business-health-scorecard',
    color: 'from-navy to-navy-dark',
  },
  {
    icon: PiggyBank,
    name: 'Cost Savings Estimator',
    description: 'Discover how much your organization could save through operational optimization.',
    href: '/tools/cost-savings-estimator',
    color: 'from-gold-dark to-gold',
  },
];

export default function ToolsPreview() {
  return (
    <section className="py-20 md:py-28 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Free Tools"
          title="Assess Your Business Performance"
          description="Use our free interactive tools to benchmark your operations and discover opportunities for improvement."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {tools.map((tool) => (
            <Link
              key={tool.name}
              href={tool.href}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`h-2 bg-gradient-to-r ${tool.color}`} />
              <div className="p-8">
                <div className="w-14 h-14 rounded-xl bg-gray-light flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <tool.icon className="w-7 h-7 text-navy" />
                </div>
                <h3 className="text-xl font-heading font-bold text-navy mb-3">{tool.name}</h3>
                <p className="text-slate text-sm leading-relaxed mb-6">{tool.description}</p>
                <span className="inline-flex items-center gap-2 text-crimson font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                  Try It Free <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
