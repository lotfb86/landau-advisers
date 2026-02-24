import { Metadata } from 'next';
import { LayoutDashboard, Layers, GitBranch, BarChart3, Target, ArrowRight, CheckCircle2 } from 'lucide-react';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata: Metadata = generatePageMetadata({
  title: 'Management System Redesign | Landau Advisers',
  description: 'Redesign the management systems that govern how your organization plans, executes, and measures performance. Create alignment from strategy to shop floor.',
  path: '/services/management-system-redesign',
});

const components = [
  {
    title: 'Strategic Planning System',
    description: 'A structured process for translating vision into actionable plans with clear ownership, timelines, and resource allocation.',
    icon: Target,
  },
  {
    title: 'Performance Management',
    description: 'KPI frameworks, dashboards, and review cadences that provide real-time visibility into performance at every level.',
    icon: BarChart3,
  },
  {
    title: 'Daily Management',
    description: 'Standard meeting structures, escalation protocols, and problem-solving routines that keep operations running smoothly day to day.',
    icon: Layers,
  },
  {
    title: 'Governance Structure',
    description: 'Clear decision rights, accountability frameworks, and communication flows that eliminate confusion and duplication.',
    icon: GitBranch,
  },
];

export default function ManagementSystemRedesignPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Services', url: '/services' },
              { name: 'Management System Redesign', url: '/services/management-system-redesign' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-gold text-sm font-semibold mb-6">
              <LayoutDashboard className="w-4 h-4" />
              Service
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Management System Redesign
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Your management system is the operating system of your organization. When it is well-designed, everything works better. When it is not, even talented teams struggle to deliver.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Redesign Your Systems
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
                label="The Challenge"
                title="Systems That Don't Serve You"
                align="left"
              />
              <div className="space-y-4 text-slate leading-relaxed">
                <p>
                  Most management systems evolve organically over time. They are a patchwork of inherited practices, individual preferences, and ad-hoc solutions that no one designed intentionally.
                </p>
                <p>
                  The result is confusion: meetings without purpose, reports nobody reads, decisions that take too long, and accountability gaps that let problems fester. People work around the system instead of within it.
                </p>
                <p>
                  A well-designed management system creates clarity, alignment, and speed. It connects strategy to execution, ensures information flows to the right people, and makes accountability clear at every level.
                </p>
              </div>
            </div>
            <div className="bg-gray-light rounded-2xl p-8">
              <h3 className="text-lg font-heading font-bold text-navy mb-6">Signs Your System Needs Redesign</h3>
              {[
                'Too many meetings with unclear outcomes',
                'Strategy disconnected from daily operations',
                'Inconsistent performance standards across departments',
                'Decisions stall or require excessive escalation',
                'Key information is siloed or inaccessible',
                'Lack of a structured improvement process',
              ].map((sign, i) => (
                <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
                  <CheckCircle2 className="w-5 h-5 text-crimson flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-navy">{sign}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Components */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="System Components"
            title="What We Design"
            description="A comprehensive management system integrates four key components to create a cohesive operating framework."
          />
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {components.map((comp, i) => {
              const Icon = comp.icon;
              return (
                <div key={i} className="bg-white rounded-xl shadow-lg p-8 border border-gray-medium/30">
                  <div className="w-12 h-12 rounded-xl bg-crimson/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-crimson" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-navy mb-2">{comp.title}</h3>
                  <p className="text-slate leading-relaxed">{comp.description}</p>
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
            title="How We Redesign Your System"
          />
          <div className="max-w-3xl mx-auto space-y-8">
            {[
              { step: '01', title: 'Current State Mapping', desc: 'We document your existing management practices, meeting structures, reporting cadences, and decision-making processes. This reveals gaps, redundancies, and misalignments.' },
              { step: '02', title: 'Future State Design', desc: 'Working with your leadership team, we design an integrated management system tailored to your strategy, culture, and industry. Every element has a clear purpose and owner.' },
              { step: '03', title: 'Pilot and Refine', desc: 'We pilot the new system in a controlled area, gather feedback, and refine before broader rollout. This ensures practical feasibility and builds organizational buy-in.' },
              { step: '04', title: 'Full Deployment', desc: 'Phased deployment across the organization with training, coaching, and support to ensure adoption. We stay engaged until the system is self-sustaining.' },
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
            Build a System That Works for You
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Stop working around broken systems. Let us help you design a management framework that drives performance and scales with your growth.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Start Your Redesign
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </>
  );
}
