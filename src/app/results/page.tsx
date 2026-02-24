import { Metadata } from 'next';
import { TrendingUp, Factory, Stethoscope, Truck, Building2, ShoppingBag, ArrowRight } from 'lucide-react';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata: Metadata = generatePageMetadata({
  title: 'Results & Case Studies | Landau Advisers',
  description: 'Real results from real engagements. See how Landau Advisers has helped organizations achieve operational excellence, leadership transformation, and measurable business outcomes.',
  path: '/results',
});

const caseStudies = [
  {
    industry: 'Manufacturing',
    icon: Factory,
    title: 'Turning Around a $50M Manufacturing Operation',
    challenge: 'A mid-market manufacturer was experiencing declining margins, increasing customer complaints, and employee turnover exceeding 35%. Production efficiency had dropped to 62% and on-time delivery was below 75%.',
    approach: 'We conducted a rapid 2-week diagnostic, implemented daily management systems, redesigned production scheduling, and launched a frontline leadership development program. We embedded with the leadership team for 6 months.',
    results: [
      { metric: '28%', label: 'Reduction in operating costs' },
      { metric: '94%', label: 'On-time delivery (from 75%)' },
      { metric: '85%', label: 'Production efficiency (from 62%)' },
      { metric: '18%', label: 'Employee turnover (from 35%)' },
    ],
    timeline: '6 months',
  },
  {
    industry: 'Healthcare',
    icon: Stethoscope,
    title: 'Streamlining Operations at a Regional Health System',
    challenge: 'A multi-facility health system was struggling with patient flow bottlenecks, excessive wait times, and staff burnout. Administrative overhead consumed 32% of revenue, well above industry benchmarks.',
    approach: 'We mapped end-to-end patient flow processes, eliminated non-value-adding steps, implemented visual management systems, and redesigned scheduling to match capacity with demand. Concurrent leadership coaching built internal improvement capability.',
    results: [
      { metric: '40%', label: 'Reduction in patient wait times' },
      { metric: '$4.2M', label: 'Annual cost savings achieved' },
      { metric: '24%', label: 'Administrative overhead (from 32%)' },
      { metric: '22pt', label: 'Improvement in staff satisfaction scores' },
    ],
    timeline: '9 months',
  },
  {
    industry: 'Transportation & Logistics',
    icon: Truck,
    title: 'Optimizing a National Logistics Network',
    challenge: 'A logistics company with 200+ vehicles and 12 distribution centers was facing rising fuel costs, route inefficiencies, and inconsistent service levels across locations. Profitability varied dramatically between sites.',
    approach: 'We standardized operations across all locations, implemented route optimization, established performance benchmarking between sites, and trained local managers in daily performance management and continuous improvement.',
    results: [
      { metric: '15%', label: 'Reduction in fuel costs' },
      { metric: '$8.5M', label: 'Total cost savings in year one' },
      { metric: '99.2%', label: 'On-time delivery rate' },
      { metric: '3x', label: 'Best practice sharing across sites' },
    ],
    timeline: '12 months',
  },
  {
    industry: 'Professional Services',
    icon: Building2,
    title: 'Scaling a Growing Professional Services Firm',
    challenge: 'A rapidly growing consulting firm had tripled in headcount but its management systems had not kept pace. Project delivery was inconsistent, utilization rates were below target, and the founder was a bottleneck for every decision.',
    approach: 'We designed and implemented a management operating system including governance structure, project management standards, talent development pipeline, and performance management framework. We coached the founder through the transition from operator to leader.',
    results: [
      { metric: '35%', label: 'Improvement in utilization rates' },
      { metric: '2x', label: 'Revenue growth sustained' },
      { metric: '90%', label: 'Client satisfaction score' },
      { metric: '0', label: 'Decisions requiring founder approval daily' },
    ],
    timeline: '8 months',
  },
  {
    industry: 'Retail Operations',
    icon: ShoppingBag,
    title: 'Operational Turnaround for Multi-Location Retailer',
    challenge: 'A regional retailer with 25 locations was losing market share to online competitors. Inventory management was poor, customer experience was inconsistent, and store managers lacked the tools and training to drive performance.',
    approach: 'We implemented standardized operating procedures across all locations, deployed a performance dashboard system, redesigned inventory management processes, and launched a store manager development program focused on customer experience and team leadership.',
    results: [
      { metric: '22%', label: 'Improvement in same-store sales' },
      { metric: '45%', label: 'Reduction in inventory shrinkage' },
      { metric: '4.5/5', label: 'Customer satisfaction rating' },
      { metric: '60%', label: 'Improvement in store manager NPS' },
    ],
    timeline: '10 months',
  },
];

export default function ResultsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Results', url: '/results' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-72 h-72 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-60 h-60 bg-crimson rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-4">
              <TrendingUp className="w-4 h-4" />
              Proven Track Record
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Results That Speak
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Over 25 years and $100M+ in documented client savings. Here are some representative examples of the impact we have delivered across industries.
            </p>
          </div>
        </div>
      </section>

      {/* Aggregate Stats */}
      <section className="py-12 bg-white border-b border-gray-medium/30">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { metric: '$100M+', label: 'Client savings delivered' },
              { metric: '25+', label: 'Years of experience' },
              { metric: '200+', label: 'Engagements completed' },
              { metric: '95%', label: 'Client satisfaction rate' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-crimson">{stat.metric}</p>
                <p className="text-sm text-slate mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Case Studies"
            title="How We Deliver Impact"
            description="Each engagement is unique, but our approach is consistent: diagnose thoroughly, implement pragmatically, and measure relentlessly."
          />
          <div className="max-w-5xl mx-auto space-y-12">
            {caseStudies.map((study, index) => {
              const Icon = study.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-xl border border-gray-medium/30 overflow-hidden"
                >
                  {/* Header */}
                  <div className="bg-navy p-6 md:p-8 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-gold uppercase tracking-wider">{study.industry}</span>
                      <h3 className="text-xl font-heading font-bold text-white">{study.title}</h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8">
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      <div>
                        <h4 className="text-sm font-bold text-crimson uppercase tracking-wider mb-3">The Challenge</h4>
                        <p className="text-slate leading-relaxed text-sm">{study.challenge}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-navy uppercase tracking-wider mb-3">Our Approach</h4>
                        <p className="text-slate leading-relaxed text-sm">{study.approach}</p>
                      </div>
                    </div>

                    {/* Results */}
                    <div className="bg-gray-light rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-sm font-bold text-navy uppercase tracking-wider">Results Achieved</h4>
                        <span className="text-xs font-semibold text-gold-dark bg-gold/10 px-3 py-1 rounded-full">{study.timeline} engagement</span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {study.results.map((result, ri) => (
                          <div key={ri} className="text-center">
                            <p className="text-2xl font-bold text-crimson">{result.metric}</p>
                            <p className="text-xs text-slate mt-1">{result.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Disclaimer + CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm text-slate mb-12 max-w-2xl mx-auto italic">
            Note: Client identities and specific details have been anonymized to protect confidentiality. Metrics represent actual results achieved during our engagements.
          </p>
          <SectionHeading
            label="Your Story Next?"
            title="Ready to Achieve Results Like These?"
            description="Every engagement starts with a conversation. Let us understand your challenges and show you what is possible."
          />
          <Button href="/contact" variant="primary" size="lg">
            Schedule a Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </>
  );
}
