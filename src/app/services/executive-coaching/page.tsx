import { Metadata } from 'next';
import { UserCheck, Shield, Brain, Rocket, MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata: Metadata = generatePageMetadata({
  title: 'Executive Coaching | Landau Advisers',
  description: 'Confidential, results-driven executive coaching for senior leaders. Accelerate growth, enhance decision-making, and maximize leadership impact.',
  path: '/services/executive-coaching',
});

const benefits = [
  {
    title: 'Enhanced Decision-Making',
    description: 'Develop frameworks for navigating complex, ambiguous situations with greater clarity and confidence.',
    icon: Brain,
  },
  {
    title: 'Accelerated Growth',
    description: 'Compress years of leadership development into months with focused, expert guidance tailored to your challenges.',
    icon: Rocket,
  },
  {
    title: 'Confidential Sounding Board',
    description: 'A trusted advisor who provides honest, unbiased feedback in a completely confidential environment.',
    icon: Shield,
  },
  {
    title: 'Stakeholder Navigation',
    description: 'Master the art of board relations, investor communications, and complex organizational dynamics.',
    icon: MessageSquare,
  },
];

export default function ExecutiveCoachingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Services', url: '/services' },
              { name: 'Executive Coaching', url: '/services/executive-coaching' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-72 h-72 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-gold text-sm font-semibold mb-6">
              <UserCheck className="w-4 h-4" />
              Service
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Executive Coaching
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Confidential, results-driven partnerships for senior leaders who want to elevate their impact. Coached by someone who has sat in the CEO chair.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Explore Coaching
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="The Reality"
                title="It's Lonely at the Top"
                align="left"
              />
              <div className="space-y-4 text-slate leading-relaxed">
                <p>
                  Senior executives face unique pressures that few people understand. The decisions you make affect hundreds or thousands of people. The stakes are enormous. And the higher you go, the fewer people you can confide in.
                </p>
                <p>
                  Executive coaching provides something rare: a confidential, experienced partner who has navigated similar challenges firsthand. Not a therapist. Not a cheerleader. A strategic thinking partner who challenges your assumptions and accelerates your growth.
                </p>
                <p>
                  Robert Landau brings the perspective of a former CEO who has led international organizations, managed turnarounds, and driven transformation. He coaches from experience, not theory.
                </p>
              </div>
            </div>
            <div className="bg-gray-light rounded-2xl p-8">
              <h3 className="text-lg font-heading font-bold text-navy mb-6">Ideal For Leaders Who</h3>
              {[
                'Are navigating a significant transition or new role',
                'Want to accelerate their leadership impact',
                'Need a confidential sounding board for critical decisions',
                'Are leading organizational change or turnaround',
                'Want to develop their executive presence',
                'Seek honest feedback in a safe environment',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
                  <CheckCircle2 className="w-5 h-5 text-crimson flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-navy">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Benefits"
            title="What Executive Coaching Delivers"
          />
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <div key={i} className="bg-white rounded-xl shadow-lg p-8 border border-gray-medium/30">
                  <div className="w-12 h-12 rounded-xl bg-crimson/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-crimson" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-navy mb-2">{benefit.title}</h3>
                  <p className="text-slate leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="The Process"
            title="How It Works"
          />
          <div className="max-w-3xl mx-auto space-y-8">
            {[
              { step: '01', title: 'Chemistry Session', desc: 'A complimentary introductory conversation to ensure mutual fit and understand your objectives. This is a partnership, and it must feel right for both parties.' },
              { step: '02', title: '360 Assessment', desc: 'A comprehensive feedback process to establish baseline awareness. We gather insights from your peers, direct reports, and stakeholders to identify development themes.' },
              { step: '03', title: 'Coaching Engagement', desc: 'Regular one-on-one sessions (typically bi-weekly) focused on your specific challenges, goals, and growth areas. Sessions combine reflection, skill-building, and accountability.' },
              { step: '04', title: 'Progress Review', desc: 'Periodic check-ins to evaluate progress against your development goals. We adjust focus areas as you grow and new challenges emerge.' },
            ].map((step, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="w-16 h-16 rounded-xl bg-crimson/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-heading font-bold text-crimson">{step.step}</span>
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-navy mb-2">{step.title}</h3>
                  <p className="text-slate leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-navy to-navy-dark">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready for Your Next Level?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Start with a complimentary chemistry session. No commitment, no pressure &mdash; just an honest conversation about where you are and where you want to go.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Schedule a Chemistry Session
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </>
  );
}
