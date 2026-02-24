import { Metadata } from 'next';
import Link from 'next/link';
import { Calculator, ClipboardCheck, PiggyBank, ArrowRight } from 'lucide-react';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata: Metadata = generatePageMetadata({
  title: 'Free Business Tools | Landau Advisers',
  description: 'Use our free business assessment tools to evaluate your ROI, organizational health, and cost savings potential. Start optimizing your business today.',
  path: '/tools',
});

const tools = [
  {
    title: 'ROI Calculator',
    description: 'Estimate the return on investment from operational consulting. Input your revenue, workforce size, and inefficiency estimates to see projected savings, ROI percentage, and payback period.',
    href: '/tools/roi-calculator',
    icon: Calculator,
    color: 'bg-crimson',
    features: ['Projected annual savings', 'ROI percentage', 'Payback period estimate', 'Per-employee impact'],
  },
  {
    title: 'Business Health Scorecard',
    description: 'Evaluate your organization across 6 critical dimensions with 18 targeted questions. Get a comprehensive radar chart visualization and an overall health score out of 100.',
    href: '/tools/business-health-scorecard',
    icon: ClipboardCheck,
    color: 'bg-navy',
    features: ['6 assessment categories', 'Radar chart visualization', 'Overall health score', 'Actionable insights'],
  },
  {
    title: 'Cost Savings Estimator',
    description: 'Discover where your organization is leaving money on the table. Get conservative and aggressive savings estimates broken down by process optimization, technology, and organizational restructuring.',
    href: '/tools/cost-savings-estimator',
    icon: PiggyBank,
    color: 'bg-gold-dark',
    features: ['Conservative & aggressive estimates', 'Category breakdown', 'Visual comparison charts', 'Complexity-adjusted results'],
  },
];

export default function ToolsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Tools', url: '/tools' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-crimson rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase mb-4 text-gold">
              Free Resources
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Business Assessment Tools
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Start evaluating your organization&apos;s potential with our free, interactive tools. No sign-up required.
            </p>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={index}
                  href={tool.href}
                  className="group block bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-medium/30 overflow-hidden hover:-translate-y-1"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className={`${tool.color} p-8 md:p-10 md:w-64 flex items-center justify-center`}>
                      <Icon className="w-16 h-16 text-white" />
                    </div>
                    <div className="flex-1 p-8 md:p-10">
                      <div className="flex items-start justify-between mb-3">
                        <h2 className="text-2xl font-heading font-bold text-navy group-hover:text-crimson transition-colors">
                          {tool.title}
                        </h2>
                        <ArrowRight className="w-5 h-5 text-slate group-hover:text-crimson group-hover:translate-x-1 transition-all mt-1.5 hidden md:block" />
                      </div>
                      <p className="text-slate mb-6 leading-relaxed">
                        {tool.description}
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {tool.features.map((feature, fi) => (
                          <div key={fi} className="flex items-center gap-2 text-sm text-navy">
                            <div className="w-1.5 h-1.5 rounded-full bg-crimson" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <SectionHeading
            label="Need More Than a Tool?"
            title="Get a Personalized Assessment"
            description="Our free tools provide valuable estimates, but every business is unique. Schedule a consultation for a tailored analysis of your specific challenges and opportunities."
          />
          <Button href="/contact" variant="primary" size="lg">
            Schedule a Free Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </>
  );
}
