import { Metadata } from 'next';
import Link from 'next/link';
import { Settings, Users, UserCheck, RefreshCw, LayoutDashboard, GraduationCap, ArrowRight } from 'lucide-react';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata: Metadata = generatePageMetadata({
  title: 'Services | Landau Advisers',
  description: 'Comprehensive management consulting services: Operational Excellence, Leadership Development, Executive Coaching, Operations Turnaround, Management System Redesign, and Training & Development.',
  path: '/services',
});

const services = [
  {
    title: 'Operational Excellence',
    description: 'Streamline operations, eliminate waste, and build systems that deliver consistent results. We implement lean methodologies and continuous improvement frameworks tailored to your organization.',
    href: '/services/operational-excellence',
    icon: Settings,
    stats: '30-40% efficiency gains typical',
  },
  {
    title: 'Leadership Development',
    description: 'Build a leadership pipeline that drives performance at every level. We develop leaders who inspire teams, execute strategy, and create cultures of accountability and innovation.',
    href: '/services/leadership-development',
    icon: Users,
    stats: 'Programs for emerging to C-suite leaders',
  },
  {
    title: 'Executive Coaching',
    description: 'One-on-one coaching for senior executives navigating complex challenges. Accelerate growth, enhance decision-making, and maximize your leadership impact.',
    href: '/services/executive-coaching',
    icon: UserCheck,
    stats: 'Confidential, results-driven partnerships',
  },
  {
    title: 'Operations Turnaround',
    description: 'Rapid intervention for underperforming operations. We diagnose root causes, stabilize performance, and implement sustainable improvement plans to get your business back on track.',
    href: '/services/operations-turnaround',
    icon: RefreshCw,
    stats: 'Results visible within 30-60 days',
  },
  {
    title: 'Management System Redesign',
    description: 'Redesign the management systems that govern how your organization plans, executes, and measures performance. Create alignment from strategy to shop floor.',
    href: '/services/management-system-redesign',
    icon: LayoutDashboard,
    stats: 'End-to-end system transformation',
  },
  {
    title: 'Training & Development',
    description: 'Custom training programs that build capability and drive behavior change. From lean manufacturing to leadership skills, we develop programs that stick.',
    href: '/services/training-development',
    icon: GraduationCap,
    stats: 'Custom programs, measurable outcomes',
  },
];

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Services', url: '/services' },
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
              What We Do
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              From operational transformation to leadership development, we provide end-to-end consulting solutions that deliver measurable results. We don&apos;t just advise &mdash; we implement.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Link
                  key={index}
                  href={service.href}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-medium/30 hover:-translate-y-1 flex flex-col"
                >
                  <div className="w-14 h-14 rounded-xl bg-crimson/10 flex items-center justify-center mb-6 group-hover:bg-crimson/20 transition-colors">
                    <Icon className="w-7 h-7 text-crimson" />
                  </div>
                  <h2 className="text-xl font-heading font-bold text-navy mb-3 group-hover:text-crimson transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-slate leading-relaxed mb-4 flex-grow">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-medium/30">
                    <span className="text-xs font-semibold text-gold-dark">{service.stats}</span>
                    <ArrowRight className="w-4 h-4 text-slate group-hover:text-crimson group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Our Approach"
            title="Implementation, Not Just Advice"
            description="Too many consulting firms deliver reports that collect dust. We embed with your team, roll up our sleeves, and drive real change."
          />
          <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Assess', desc: 'Comprehensive diagnostic of current state, challenges, and opportunities.' },
              { step: '02', title: 'Design', desc: 'Tailored strategy and roadmap with clear milestones and success metrics.' },
              { step: '03', title: 'Implement', desc: 'Hands-on execution alongside your team to drive sustainable change.' },
              { step: '04', title: 'Sustain', desc: 'Knowledge transfer and systems to ensure long-term performance.' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-heading font-bold text-crimson/20 mb-2">{item.step}</div>
                <h3 className="text-lg font-heading font-bold text-navy mb-2">{item.title}</h3>
                <p className="text-sm text-slate leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy">
        <div className="container mx-auto px-6 text-center">
          <SectionHeading
            label="Ready to Start?"
            title="Let's Discuss Your Challenges"
            description="Every organization is unique. Schedule a complimentary consultation to explore how we can help."
            dark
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
