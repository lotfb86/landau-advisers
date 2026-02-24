import { Metadata } from 'next';
import { Users, Target, Lightbulb, Award, Heart, Compass, ArrowRight, CheckCircle2 } from 'lucide-react';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export const metadata: Metadata = generatePageMetadata({
  title: 'Leadership Development Consulting | Landau Advisers',
  description: 'Build a leadership pipeline that drives performance at every level. Programs for emerging leaders to C-suite executives with measurable business impact.',
  path: '/services/leadership-development',
});

const pillars = [
  {
    title: 'Self-Awareness',
    description: 'Leaders who understand their strengths, blind spots, and impact on others make better decisions and build stronger teams.',
    icon: Compass,
  },
  {
    title: 'Strategic Thinking',
    description: 'Move beyond tactical management to strategic leadership that anticipates challenges and positions the organization for growth.',
    icon: Target,
  },
  {
    title: 'Talent Liberation',
    description: 'Leadership is the liberation of talent. We teach leaders to unlock the full potential of every team member.',
    icon: Lightbulb,
  },
  {
    title: 'Emotional Intelligence',
    description: 'Develop the interpersonal skills that drive engagement, resolve conflict, and create psychologically safe environments.',
    icon: Heart,
  },
];

const programs = [
  {
    level: 'Emerging Leaders',
    audience: 'High-potential individual contributors transitioning to management roles',
    topics: ['Delegation and empowerment', 'Giving effective feedback', 'Time management and prioritization', 'Building credibility and influence'],
    duration: '8-12 weeks',
  },
  {
    level: 'Mid-Level Leaders',
    audience: 'Directors and managers leading teams or departments',
    topics: ['Strategic planning and execution', 'Cross-functional collaboration', 'Change management', 'Performance coaching'],
    duration: '12-16 weeks',
  },
  {
    level: 'Senior Executives',
    audience: 'VPs, C-suite, and senior leaders driving organizational strategy',
    topics: ['Visionary leadership', 'Board and stakeholder management', 'Organizational culture transformation', 'Succession planning'],
    duration: 'Ongoing partnership',
  },
];

export default function LeadershipDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Services', url: '/services' },
              { name: 'Leadership Development', url: '/services/leadership-development' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-80 h-80 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-gold text-sm font-semibold mb-6">
              <Users className="w-4 h-4" />
              Service
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Leadership Development
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-4">
              Build leaders who inspire performance, drive accountability, and create cultures where talent thrives.
            </p>
            <p className="text-lg text-gold italic font-heading mb-8">
              &ldquo;Leadership is the liberation of talent.&rdquo;
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Build Your Leadership Pipeline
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
              title="Leadership Makes or Breaks Organizations"
              description="Organizations don't fail because of strategy. They fail because of execution. And execution depends on leadership at every level."
            />
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4 text-slate leading-relaxed">
                <p>
                  Most companies promote top performers into leadership roles without giving them the skills to succeed. Technical expertise does not automatically translate into leadership capability.
                </p>
                <p>
                  The result? Disengaged teams, high turnover, and a leadership vacuum that undermines even the best strategies. Meanwhile, competitors who invest in leadership development consistently outperform.
                </p>
              </div>
              <div className="bg-gray-light rounded-2xl p-8">
                <h3 className="text-lg font-heading font-bold text-navy mb-4">Warning Signs</h3>
                {[
                  'High employee turnover, especially among top talent',
                  'Managers who struggle to hold direct reports accountable',
                  'Siloed thinking with poor cross-functional collaboration',
                  'Over-reliance on a few key leaders for all decisions',
                  'Difficulty filling leadership positions from within',
                ].map((sign, i) => (
                  <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
                    <CheckCircle2 className="w-5 h-5 text-crimson flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-navy">{sign}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Our Framework"
            title="Four Pillars of Leadership Excellence"
          />
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div key={i} className="bg-white rounded-xl shadow-lg p-6 border border-gray-medium/30 text-center">
                  <div className="w-14 h-14 rounded-full bg-crimson/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-crimson" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-navy mb-2">{pillar.title}</h3>
                  <p className="text-sm text-slate leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeading
            label="Programs"
            title="Tailored to Every Level"
            description="We design development programs for leaders at every stage of their career, from first-time managers to seasoned executives."
          />
          <div className="max-w-5xl mx-auto space-y-8">
            {programs.map((program, i) => (
              <div key={i} className="bg-gray-light rounded-2xl p-8 border border-gray-medium/30">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="md:w-1/3">
                    <div className="inline-flex items-center gap-2 bg-crimson/10 px-3 py-1 rounded-full mb-2">
                      <Award className="w-4 h-4 text-crimson" />
                      <span className="text-sm font-semibold text-crimson">{program.duration}</span>
                    </div>
                    <h3 className="text-xl font-heading font-bold text-navy mb-2">{program.level}</h3>
                    <p className="text-sm text-slate">{program.audience}</p>
                  </div>
                  <div className="md:w-2/3">
                    <p className="text-sm font-semibold text-navy mb-3">Key Development Areas</p>
                    <div className="grid grid-cols-2 gap-2">
                      {program.topics.map((topic, ti) => (
                        <div key={ti} className="flex items-center gap-2 text-sm text-slate">
                          <div className="w-1.5 h-1.5 rounded-full bg-crimson" />
                          {topic}
                        </div>
                      ))}
                    </div>
                  </div>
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
            Invest in Your Leaders, Transform Your Organization
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            The quality of your leadership determines the ceiling of your organization. Let us help you raise it.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Schedule a Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </>
  );
}
