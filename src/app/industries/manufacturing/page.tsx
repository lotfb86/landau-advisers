import { Metadata } from 'next';
import { Factory, Settings, BarChart3, Shield, Wrench, Truck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata: Metadata = generatePageMetadata({
  title: 'Manufacturing Consulting | Landau Advisers',
  description: 'Expert manufacturing consulting: lean implementation, production optimization, quality systems, and supply chain improvement. Over 20 years of hands-on manufacturing leadership experience.',
  path: '/industries/manufacturing',
});

const capabilities = [
  {
    title: 'Lean Manufacturing',
    description: 'Full lean system implementation including value stream mapping, standard work, visual management, pull systems, and continuous improvement frameworks.',
    icon: Settings,
  },
  {
    title: 'Production Optimization',
    description: 'Increase throughput, reduce cycle times, and maximize equipment utilization through data-driven scheduling, bottleneck analysis, and constraint management.',
    icon: BarChart3,
  },
  {
    title: 'Quality Systems',
    description: 'Design and implement quality management systems that prevent defects, reduce rework, and build a zero-defect culture throughout your operations.',
    icon: Shield,
  },
  {
    title: 'Maintenance Excellence',
    description: 'Transform reactive maintenance into proactive asset management with TPM, predictive maintenance programs, and reliability engineering.',
    icon: Wrench,
  },
  {
    title: 'Supply Chain Optimization',
    description: 'Rationalize your supply base, optimize inventory levels, and build resilient supply chains that balance cost, quality, and delivery performance.',
    icon: Truck,
  },
  {
    title: 'Shop Floor Leadership',
    description: 'Develop frontline leaders who drive daily performance through structured problem-solving, team engagement, and accountability systems.',
    icon: Factory,
  },
];

const challenges = [
  'Declining margins and rising material costs',
  'Labor shortages and high turnover',
  'Inconsistent quality and excessive rework',
  'Long lead times affecting customer satisfaction',
  'Aging equipment and reactive maintenance',
  'Difficulty scaling production to meet demand',
  'Complex supply chain management',
  'Regulatory compliance and safety requirements',
];

export default function ManufacturingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Industries', url: '/industries' },
              { name: 'Manufacturing', url: '/industries/manufacturing' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-72 h-72 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-60 h-60 bg-crimson rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-gold text-sm font-semibold mb-6">
              <Factory className="w-4 h-4" />
              Industry Expertise
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Manufacturing Consulting
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              We have spent decades on factory floors. We understand the challenges of manufacturing operations from the inside, not from a conference room. Our consulting delivers practical, implementable solutions that your team can sustain.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Improve Your Manufacturing Operations
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="We Understand"
                title="Manufacturing Challenges We Solve"
                align="left"
              />
              <p className="text-slate leading-relaxed mb-6">
                Modern manufacturers face a perfect storm of pressures: rising costs, labor challenges, supply chain volatility, and increasing customer expectations. The companies that thrive are those that build operational systems capable of delivering excellence consistently.
              </p>
              <p className="text-slate leading-relaxed">
                Robert Landau&apos;s experience as CEO of LOTS Group Canada (a Scania/Traton subsidiary) gives him firsthand understanding of complex manufacturing operations, international supply chains, and the leadership demands of the manufacturing sector.
              </p>
            </div>
            <div className="bg-gray-light rounded-2xl p-8">
              <h3 className="text-lg font-heading font-bold text-navy mb-6">Common Challenges</h3>
              {challenges.map((challenge, i) => (
                <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
                  <CheckCircle2 className="w-5 h-5 text-crimson flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-navy">{challenge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Our Capabilities"
            title="How We Help Manufacturers"
            description="Comprehensive manufacturing consulting that addresses every dimension of operational performance."
          />
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <div key={i} className="bg-white rounded-xl shadow-lg p-6 border border-gray-medium/30 hover:shadow-xl hover:-translate-y-0.5 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-crimson/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-crimson" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-navy mb-2">{cap.title}</h3>
                  <p className="text-sm text-slate leading-relaxed">{cap.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-20 bg-navy">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Manufacturing Results"
            title="What Our Clients Achieve"
            dark
          />
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { metric: 'Up to 40%', label: 'Waste reduction' },
              { metric: 'Up to 25%', label: 'Throughput improvement' },
              { metric: 'Up to 50%', label: 'Reduction in rework' },
              { metric: '95%+', label: 'On-time delivery target' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 backdrop-blur rounded-xl p-6 text-center border border-white/10">
                <p className="text-3xl font-bold text-gold mb-2">{stat.metric}</p>
                <p className="text-sm text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-crimson to-crimson-dark">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Transform Your Manufacturing Operations
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Whether you need a focused improvement project or a complete operational transformation, we have the experience and methodology to deliver results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="secondary" size="lg">
              Schedule an Assessment
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button href="/results" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-crimson">
              See Our Results
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
