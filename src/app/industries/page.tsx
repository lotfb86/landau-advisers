import { Metadata } from 'next';
import Link from 'next/link';
import { Factory, Stethoscope, Truck, Building2, ArrowRight } from 'lucide-react';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata: Metadata = generatePageMetadata({
  title: 'Industries We Serve | Landau Advisers',
  description: 'Deep industry expertise in manufacturing, healthcare, transportation, and logistics. We understand the unique challenges and opportunities in your sector.',
  path: '/industries',
});

const industries = [
  {
    title: 'Manufacturing',
    description: 'From lean production systems to supply chain optimization, we help manufacturers reduce waste, improve throughput, and build world-class operations. Our experience spans discrete manufacturing, process manufacturing, and assembly operations.',
    href: '/industries/manufacturing',
    icon: Factory,
    expertise: ['Lean manufacturing implementation', 'Production scheduling optimization', 'Quality management systems', 'Supply chain rationalization'],
  },
  {
    title: 'Healthcare',
    description: 'We help healthcare organizations improve patient flow, reduce administrative burden, and build systems that support exceptional care delivery. Our work spans hospitals, clinics, and health system administration.',
    href: '/industries/healthcare',
    icon: Stethoscope,
    expertise: ['Patient flow optimization', 'Administrative cost reduction', 'Staff scheduling and utilization', 'Quality and safety improvement'],
  },
  {
    title: 'Transportation & Logistics',
    description: 'With deep experience including leading a Scania/Traton subsidiary, we understand the complexities of fleet operations, distribution networks, and logistics optimization at scale.',
    href: '/industries',
    icon: Truck,
    expertise: ['Route and fleet optimization', 'Distribution network design', 'Performance standardization', 'Cost reduction initiatives'],
  },
  {
    title: 'Professional Services',
    description: 'We help growing professional services firms scale their operations, develop leaders, and build management systems that support sustainable growth without sacrificing quality.',
    href: '/industries',
    icon: Building2,
    expertise: ['Utilization optimization', 'Project delivery standardization', 'Talent development pipelines', 'Growth scaling strategies'],
  },
];

export default function IndustriesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Industries', url: '/industries' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-72 h-72 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-crimson rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase mb-4 text-gold">
              Industry Expertise
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Industries We Serve
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              While our methodologies are universal, our implementation is deeply informed by industry-specific knowledge. We speak your language and understand your challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-xl border border-gray-medium/30 overflow-hidden hover:shadow-2xl transition-shadow"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="bg-navy p-8 md:p-10 md:w-72 flex items-center justify-center">
                      <Icon className="w-16 h-16 text-gold" />
                    </div>
                    <div className="flex-1 p-8 md:p-10">
                      <h2 className="text-2xl font-heading font-bold text-navy mb-3">
                        {industry.title}
                      </h2>
                      <p className="text-slate leading-relaxed mb-6">
                        {industry.description}
                      </p>
                      <div className="grid grid-cols-2 gap-2 mb-6">
                        {industry.expertise.map((item, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-navy">
                            <div className="w-1.5 h-1.5 rounded-full bg-crimson" />
                            {item}
                          </div>
                        ))}
                      </div>
                      {industry.href !== '/industries' && (
                        <Link
                          href={industry.href}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-crimson hover:text-crimson-dark transition-colors"
                        >
                          Learn More <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Universal Value */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Beyond Industries"
            title="Principles That Work Everywhere"
            description="While industry expertise matters, the fundamentals of operational excellence and leadership effectiveness transcend any single sector."
          />
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-slate leading-relaxed mb-8">
              Whether you operate in manufacturing, healthcare, technology, or any other sector, the same core principles drive sustainable performance improvement. We bring both universal best practices and industry-specific insight to every engagement.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Discuss Your Industry Challenges
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
