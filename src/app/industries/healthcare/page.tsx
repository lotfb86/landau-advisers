import { Metadata } from 'next';
import { Stethoscope, Users, Clock, TrendingUp, ShieldCheck, Heart, ArrowRight, CheckCircle2 } from 'lucide-react';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata: Metadata = generatePageMetadata({
  title: 'Healthcare Consulting | Landau Advisers',
  description: 'Healthcare operations consulting: patient flow optimization, administrative cost reduction, staff utilization, and quality improvement. Practical solutions that improve both outcomes and efficiency.',
  path: '/industries/healthcare',
});

const capabilities = [
  {
    title: 'Patient Flow Optimization',
    description: 'Redesign patient pathways to reduce wait times, eliminate bottlenecks, and improve the overall patient experience from arrival to discharge.',
    icon: Clock,
  },
  {
    title: 'Administrative Efficiency',
    description: 'Streamline back-office operations, reduce administrative overhead, and eliminate non-value-adding activities that consume resources without improving care.',
    icon: TrendingUp,
  },
  {
    title: 'Staff Utilization & Scheduling',
    description: 'Optimize staffing models to match capacity with demand, reduce overtime costs, and improve work-life balance for clinical and support staff.',
    icon: Users,
  },
  {
    title: 'Quality & Safety Improvement',
    description: 'Implement structured improvement methodologies to reduce medical errors, improve clinical outcomes, and build a culture of continuous quality improvement.',
    icon: ShieldCheck,
  },
  {
    title: 'Care Team Effectiveness',
    description: 'Develop high-performing clinical teams through leadership development, communication training, and interdisciplinary collaboration frameworks.',
    icon: Heart,
  },
  {
    title: 'Operational Transformation',
    description: 'End-to-end redesign of healthcare operations including process standardization, performance management, and technology-enabled improvement.',
    icon: Stethoscope,
  },
];

const challenges = [
  'Increasing costs with pressure to reduce spending',
  'Staff burnout and retention challenges',
  'Long patient wait times and poor flow',
  'Administrative burden consuming clinical resources',
  'Inconsistent quality and safety outcomes',
  'Difficulty adapting to new care delivery models',
  'Regulatory compliance complexity',
  'Aging infrastructure and technology gaps',
];

export default function HealthcarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Industries', url: '/industries' },
              { name: 'Healthcare', url: '/industries/healthcare' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-crimson rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-gold text-sm font-semibold mb-6">
              <Stethoscope className="w-4 h-4" />
              Industry Expertise
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Healthcare Consulting
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Healthcare organizations face unique pressures: deliver exceptional patient care while managing rising costs, staffing challenges, and regulatory complexity. We help you do both, better.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Improve Your Healthcare Operations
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
                label="Healthcare Realities"
                title="The Challenges You Face"
                align="left"
              />
              <div className="space-y-4 text-slate leading-relaxed">
                <p>
                  Healthcare organizations are under enormous pressure to improve quality, reduce costs, and enhance the patient experience simultaneously. Traditional approaches often address symptoms rather than root causes.
                </p>
                <p>
                  The operational excellence principles that have transformed manufacturing and logistics are equally powerful in healthcare settings. The key is adapting them thoughtfully to the clinical environment, respecting the unique culture and mission of healthcare.
                </p>
                <p>
                  We bring a practical, respectful approach that works alongside clinical leaders to improve systems without disrupting patient care.
                </p>
              </div>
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
            title="How We Help Healthcare Organizations"
            description="Practical, implementable solutions that improve both operational efficiency and patient outcomes."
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
            label="Healthcare Results"
            title="Impact We Have Delivered"
            dark
          />
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { metric: 'Up to 40%', label: 'Reduction in wait times' },
              { metric: 'Up to 25%', label: 'Administrative cost savings' },
              { metric: 'Up to 30%', label: 'Improvement in staff satisfaction' },
              { metric: 'Up to 20%', label: 'Increase in patient throughput' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 backdrop-blur rounded-xl p-6 text-center border border-white/10">
                <p className="text-3xl font-bold text-gold mb-2">{stat.metric}</p>
                <p className="text-sm text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Note */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeading
              label="Our Commitment"
              title="Patient Care Comes First"
              description="We understand that healthcare is different. Every improvement we implement is designed to enhance, never compromise, the quality of patient care."
            />
            <p className="text-slate leading-relaxed mb-8">
              Our approach is collaborative, working alongside clinicians and administrators to find solutions that work in the real world of healthcare delivery. We bring operational expertise; your team brings clinical wisdom. Together, we build better systems.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-crimson to-crimson-dark">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Better Operations, Better Care
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Schedule a consultation to discuss how operational excellence principles can improve both efficiency and patient outcomes at your organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="secondary" size="lg">
              Schedule a Consultation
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
