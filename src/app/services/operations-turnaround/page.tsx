import { Metadata } from 'next';
import { RefreshCw, AlertTriangle, Clock, Shield, TrendingUp, ArrowRight, CheckCircle2 } from 'lucide-react';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata: Metadata = generatePageMetadata({
  title: 'Operations Turnaround Consulting | Landau Advisers',
  description: 'Rapid intervention for underperforming operations. Diagnose root causes, stabilize performance, and implement sustainable improvement plans. Results visible within 30-60 days.',
  path: '/services/operations-turnaround',
});

const phases = [
  {
    phase: 'Week 1-2',
    title: 'Rapid Diagnostic',
    description: 'Intensive assessment to identify root causes of underperformance. We analyze operations, financials, team dynamics, and customer impact to build a clear picture of the situation.',
    icon: AlertTriangle,
    color: 'bg-crimson',
  },
  {
    phase: 'Week 2-4',
    title: 'Stabilization',
    description: 'Immediate interventions to stop the bleeding. We address critical issues, implement quick wins, and establish temporary controls while developing the longer-term plan.',
    icon: Shield,
    color: 'bg-gold-dark',
  },
  {
    phase: 'Month 2-3',
    title: 'Structural Improvement',
    description: 'Systematic implementation of process improvements, organizational changes, and management systems that address root causes rather than symptoms.',
    icon: RefreshCw,
    color: 'bg-navy',
  },
  {
    phase: 'Month 3-6',
    title: 'Sustainable Performance',
    description: 'Lock in improvements through training, standard work, performance management systems, and leadership development that ensures lasting results.',
    icon: TrendingUp,
    color: 'bg-green-600',
  },
];

export default function OperationsTurnaroundPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Services', url: '/services' },
              { name: 'Operations Turnaround', url: '/services/operations-turnaround' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-72 h-72 bg-crimson rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-gold text-sm font-semibold mb-6">
              <RefreshCw className="w-4 h-4" />
              Service
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Operations Turnaround
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              When operations are underperforming, you need more than advice. You need someone who can step in, diagnose the problem, and drive immediate improvement. That is what we do.
            </p>
            <div className="flex items-center gap-3 mb-8">
              <Clock className="w-5 h-5 text-gold" />
              <span className="text-gold font-semibold">Visible results within 30-60 days</span>
            </div>
            <Button href="/contact" variant="primary" size="lg">
              Get Immediate Help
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
                label="The Situation"
                title="When Things Go Wrong"
                align="left"
              />
              <div className="space-y-4 text-slate leading-relaxed">
                <p>
                  Underperforming operations drain cash, damage customer relationships, and demoralize teams. The longer the situation persists, the harder it becomes to recover.
                </p>
                <p>
                  Sometimes the root cause is clear: a failed system migration, a key leader departure, or rapid growth that outpaced processes. Often, the decline is gradual, the result of accumulated small failures that compound over time.
                </p>
                <p>
                  Robert Landau has led turnarounds as a CEO and consultant across manufacturing, logistics, and service operations. He does not diagnose from a distance. He embeds with your team and drives change from within.
                </p>
              </div>
            </div>
            <div className="bg-crimson/5 rounded-2xl p-8 border border-crimson/20">
              <h3 className="text-lg font-heading font-bold text-navy mb-6">Signs You Need a Turnaround</h3>
              {[
                'Declining customer satisfaction and rising complaints',
                'Missed deadlines and delivery commitments',
                'Rising costs without corresponding revenue growth',
                'Employee morale and engagement dropping',
                'Key performance metrics trending in wrong direction',
                'Leadership team overwhelmed and reactive',
              ].map((sign, i) => (
                <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
                  <AlertTriangle className="w-5 h-5 text-crimson flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-navy">{sign}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Our Approach"
            title="A Proven Turnaround Framework"
            description="Speed matters in a turnaround. Our phased approach delivers quick wins while building toward sustainable transformation."
          />
          <div className="max-w-4xl mx-auto">
            {phases.map((phase, i) => {
              const Icon = phase.icon;
              return (
                <div key={i} className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className={`w-14 h-14 ${phase.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    {i < phases.length - 1 && (
                      <div className="w-0.5 flex-1 bg-gray-medium mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <span className="text-xs font-bold text-crimson uppercase tracking-wider">{phase.phase}</span>
                    <h3 className="text-xl font-heading font-bold text-navy mb-2">{phase.title}</h3>
                    <p className="text-slate leading-relaxed">{phase.description}</p>
                  </div>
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
            label="Track Record"
            title="Turnaround Results"
            dark
          />
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { metric: '30+', label: 'Turnarounds led' },
              { metric: '90%', label: 'Success rate' },
              { metric: '45 days', label: 'Average time to first results' },
              { metric: '$100M+', label: 'Value recovered for clients' },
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
            Don&apos;t Wait for Things to Get Worse
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Every day of inaction costs money and erodes team confidence. Let us help you turn things around, starting this week.
          </p>
          <Button href="/contact" variant="secondary" size="lg">
            Request Urgent Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </>
  );
}
