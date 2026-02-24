import { Metadata } from 'next';
import { GraduationCap, BookOpen, Wrench, Users, BarChart3, ArrowRight, CheckCircle2 } from 'lucide-react';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata: Metadata = generatePageMetadata({
  title: 'Training & Development Programs | Landau Advisers',
  description: 'Custom training programs that build capability and drive behavior change. From lean manufacturing to leadership skills, we develop programs that deliver measurable results.',
  path: '/services/training-development',
});

const programs = [
  {
    title: 'Lean Operations',
    description: 'Hands-on training in lean principles, value stream mapping, waste elimination, 5S, Kaizen, and continuous improvement methodologies.',
    icon: Wrench,
    audience: 'Operations teams, supervisors, and managers',
  },
  {
    title: 'Leadership Essentials',
    description: 'Foundational leadership skills including communication, delegation, feedback, coaching, and performance management.',
    icon: Users,
    audience: 'New managers and team leads',
  },
  {
    title: 'Problem-Solving & Decision-Making',
    description: 'Structured approaches to root cause analysis, A3 thinking, and data-driven decision-making for teams at all levels.',
    icon: BookOpen,
    audience: 'All team members',
  },
  {
    title: 'Performance Management',
    description: 'Training leaders to set clear expectations, track KPIs, conduct effective reviews, and develop improvement plans.',
    icon: BarChart3,
    audience: 'Managers and supervisors',
  },
];

const differentiators = [
  {
    title: 'Custom Design',
    description: 'Every program is tailored to your industry, culture, and specific challenges. No off-the-shelf solutions.',
  },
  {
    title: 'Action-Oriented',
    description: 'Participants apply what they learn immediately through real projects and challenges from their workplace.',
  },
  {
    title: 'Measurable Outcomes',
    description: 'We establish clear metrics before training begins and track impact on actual business performance.',
  },
  {
    title: 'Sustained Learning',
    description: 'Follow-up coaching, reinforcement sessions, and peer learning communities ensure lasting behavior change.',
  },
];

export default function TrainingDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Services', url: '/services' },
              { name: 'Training & Development', url: '/services/training-development' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-crimson rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-gold text-sm font-semibold mb-6">
              <GraduationCap className="w-4 h-4" />
              Service
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Training & Development
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Build lasting capability through custom training programs designed for your organization. We focus on behavior change and measurable business outcomes, not just knowledge transfer.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Design Your Program
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              label="The Challenge"
              title="Training That Actually Works"
              description="Most corporate training fails to change behavior. People attend, they nod along, and then they go back to doing exactly what they did before. We take a different approach."
            />
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-crimson/5 rounded-2xl p-8 border border-crimson/10">
                <h3 className="text-lg font-heading font-bold text-navy mb-4">Traditional Training</h3>
                {[
                  'Generic, off-the-shelf content',
                  'Passive lecture format',
                  'No connection to real work',
                  'No measurement of impact',
                  'No follow-up or reinforcement',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
                    <span className="text-crimson font-bold">x</span>
                    <span className="text-sm text-slate">{item}</span>
                  </div>
                ))}
              </div>
              <div className="bg-green-50 rounded-2xl p-8 border border-green-200">
                <h3 className="text-lg font-heading font-bold text-navy mb-4">Our Approach</h3>
                {[
                  'Custom-designed for your context',
                  'Interactive, experiential learning',
                  'Applied to real business challenges',
                  'Clear metrics and ROI tracking',
                  'Ongoing coaching and reinforcement',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-navy">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Our Programs"
            title="Training That Drives Results"
            description="We design and deliver programs across four core areas, each customized to your organization's specific needs."
          />
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {programs.map((program, i) => {
              const Icon = program.icon;
              return (
                <div key={i} className="bg-white rounded-xl shadow-lg p-8 border border-gray-medium/30">
                  <div className="w-12 h-12 rounded-xl bg-crimson/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-crimson" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-navy mb-2">{program.title}</h3>
                  <p className="text-slate leading-relaxed mb-4">{program.description}</p>
                  <p className="text-xs font-semibold text-gold-dark">For: {program.audience}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Our Difference"
            title="Why Our Training Sticks"
          />
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {differentiators.map((diff, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg bg-crimson/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-heading font-bold text-crimson">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-lg font-heading font-bold text-navy mb-1">{diff.title}</h3>
                  <p className="text-slate leading-relaxed text-sm">{diff.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-crimson to-crimson-dark">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Invest in Your Team&apos;s Capability
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Training is not an expense. It is an investment with measurable returns. Let us design a program that builds the skills your organization needs.
          </p>
          <Button href="/contact" variant="secondary" size="lg">
            Discuss Your Training Needs
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </>
  );
}
