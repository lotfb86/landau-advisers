import { Metadata } from 'next';
import { Settings, Target, TrendingUp, CheckCircle2, BarChart3, Zap, ArrowRight } from 'lucide-react';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata: Metadata = generatePageMetadata({
  title: 'Operational Excellence Consulting | Landau Advisers',
  description: 'Streamline operations, eliminate waste, and build systems that deliver consistent results. Over 20 years of hands-on experience driving operational transformation.',
  path: '/services/operational-excellence',
});

const outcomes = [
  { metric: 'Up to 40%', label: 'Reduction in operational waste' },
  { metric: 'Up to 25%', label: 'Improvement in throughput' },
  { metric: 'Up to 50%', label: 'Faster cycle times' },
  { metric: '20%+', label: 'Cost reduction in first year' },
];

const processSteps = [
  {
    title: 'Operational Assessment',
    description: 'We conduct a thorough analysis of your current operations, mapping processes, identifying bottlenecks, and quantifying waste across your entire value chain.',
    icon: BarChart3,
  },
  {
    title: 'Strategy Development',
    description: 'Based on our findings, we develop a prioritized improvement roadmap with clear milestones, resource requirements, and expected ROI for each initiative.',
    icon: Target,
  },
  {
    title: 'Lean Implementation',
    description: 'We implement lean methodologies, continuous improvement frameworks, and standard work practices alongside your team, building capability as we go.',
    icon: Zap,
  },
  {
    title: 'Performance Sustainment',
    description: 'We establish management systems, KPI dashboards, and daily management practices that ensure improvements are sustained long after our engagement ends.',
    icon: TrendingUp,
  },
];

export default function OperationalExcellencePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Services', url: '/services' },
              { name: 'Operational Excellence', url: '/services/operational-excellence' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-72 h-72 bg-crimson rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-gold text-sm font-semibold mb-6">
              <Settings className="w-4 h-4" />
              Service
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Operational Excellence
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Streamline operations, eliminate waste, and build systems that deliver consistent, measurable results. We bring over 20 years of hands-on experience to every engagement.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Discuss Your Operations
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="The Challenge"
                title="Operations Holding You Back?"
                align="left"
              />
              <div className="space-y-4 text-slate leading-relaxed">
                <p>
                  Most organizations operate at 60-70% of their potential. Inefficient processes, unclear standards, and fragmented systems create waste that silently erodes profitability.
                </p>
                <p>
                  The problem is not a lack of effort. Your team is likely working harder than they need to. The problem is the system they work within. Without a structured approach to operational excellence, even talented teams struggle to deliver consistent results.
                </p>
                <p>
                  The gap between where you are and where you could be represents millions in unrealized value. The question is not whether you can afford to invest in operational excellence, but whether you can afford not to.
                </p>
              </div>
            </div>
            <div className="bg-gray-light rounded-2xl p-8">
              <h3 className="text-lg font-heading font-bold text-navy mb-6">Common Symptoms</h3>
              {[
                'Inconsistent quality or delivery performance',
                'High levels of rework and waste',
                'Reliance on firefighting over prevention',
                'Siloed departments with poor communication',
                'Unclear or outdated standard operating procedures',
                'Limited visibility into key performance metrics',
              ].map((symptom, i) => (
                <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
                  <CheckCircle2 className="w-5 h-5 text-crimson flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-navy">{symptom}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-20 bg-navy">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Expected Outcomes"
            title="Results You Can Measure"
            description="Our operational excellence engagements deliver tangible, quantifiable improvements."
            dark
          />
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {outcomes.map((outcome, i) => (
              <div key={i} className="bg-white/5 backdrop-blur rounded-xl p-6 text-center border border-white/10">
                <p className="text-3xl md:text-4xl font-bold text-gold mb-2">{outcome.metric}</p>
                <p className="text-sm text-gray-300">{outcome.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Our Approach"
            title="A Proven Process"
            description="We follow a structured methodology refined over decades of implementation across diverse industries."
          />
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="bg-white rounded-xl shadow-lg p-8 border border-gray-medium/30">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-crimson/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-crimson" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-crimson/50">STEP {i + 1}</span>
                      <h3 className="text-lg font-heading font-bold text-navy">{step.title}</h3>
                    </div>
                  </div>
                  <p className="text-slate leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-crimson to-crimson-dark">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Unlock Your Operational Potential?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Schedule a complimentary assessment to identify your biggest opportunities for improvement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="secondary" size="lg">
              Schedule an Assessment
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button href="/tools/roi-calculator" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-crimson">
              Calculate Your ROI
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
