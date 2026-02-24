import { Metadata } from 'next';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { Award, Globe, Users, TrendingUp, Briefcase, Heart, ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = generatePageMetadata({
  title: 'About Robert Landau | Management Consultant Portland, OR',
  description: 'Meet Robert Landau — over 20 years of management consulting experience across manufacturing, healthcare, and logistics. CEO of LOTS Group Canada. Based in Portland, Oregon.',
  path: '/about',
});

const credentials = [
  { icon: Briefcase, label: 'Principal Consultant', detail: 'Landau Advisers LLC' },
  { icon: Globe, label: 'CEO / Managing Director', detail: 'LOTS Group Canada (Scania/Traton Group)' },
  { icon: Award, label: 'Licensed Principal Broker', detail: 'Transworld Business Advisors of Portland' },
];

const expertise = [
  'Operational Excellence & Lean Manufacturing',
  'Leadership Development & Executive Coaching',
  'Change Management & Cultural Transformation',
  'Strategic Planning & Execution',
  'Operations Turnaround & Performance Improvement',
  'HR Process Design & Talent Development',
  'M&A Advisory & Business Brokerage',
  'Training Program Design & Facilitation',
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'About', url: '/about' },
          ])),
        }}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-navy via-navy-dark to-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold rounded-full blur-[150px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">About</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight">
              Leadership Is the Liberation of Talent
            </h1>
            <p className="mt-6 text-xl text-gray-300 leading-relaxed">
              Robert Landau has spent over 20 years helping organizations unlock the potential of their people, optimize their operations, and achieve results that matter.
            </p>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
            {/* Photo Column */}
            <div className="lg:col-span-2">
              <div className="sticky top-32">
                <div className="relative">
                  <div className="w-full aspect-[3/4] bg-gradient-to-br from-navy/10 to-crimson/10 rounded-2xl flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-32 h-32 mx-auto rounded-full bg-navy/10 flex items-center justify-center mb-4">
                        <Users className="w-16 h-16 text-navy/40" />
                      </div>
                      <p className="text-navy font-heading font-bold text-xl">Robert Landau</p>
                      <p className="text-slate text-sm mt-1">Principal Consultant</p>
                    </div>
                  </div>
                  {/* Decorative element */}
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gold/10 rounded-2xl -z-10" />
                  <div className="absolute -top-4 -left-4 w-24 h-24 bg-crimson/10 rounded-2xl -z-10" />
                </div>

                <div className="mt-8 space-y-4">
                  {credentials.map((cred) => (
                    <div key={cred.label} className="flex items-start gap-3 p-4 bg-gray-light rounded-xl">
                      <cred.icon className="w-5 h-5 text-crimson mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-navy">{cred.label}</p>
                        <p className="text-xs text-slate mt-0.5">{cred.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-3 space-y-8">
              <div>
                <h2 className="text-3xl font-heading font-bold text-navy mb-6">The Story</h2>
                <div className="space-y-4 text-slate leading-relaxed">
                  <p>
                    Robert Landau grew up in Montreal, Canada, and has lived and worked across North America — from Northern Canadian mining towns to the Deep South, and now Portland, Oregon. This breadth of experience across industries, geographies, and cultures gives him a perspective that most consultants simply don&apos;t have.
                  </p>
                  <p>
                    With over 20 years leading Sales, Operations, HR, and Finance initiatives, Robert has built a career around one core belief: <strong className="text-navy">great consulting means getting in the trenches with your client, not watching from the sidelines.</strong>
                  </p>
                  <p>
                    He has saved his clients more than <strong className="text-navy">$100 million</strong> by helping them close their &ldquo;execution gap&rdquo; — the distance between strategy and results. His approach blends proven methodologies with custom solutions tailored to each organization&apos;s unique culture, people, and challenges.
                  </p>
                  <p>
                    Robert currently serves as CEO and Managing Director of <strong className="text-navy">LOTS Group Canada</strong>, a subsidiary of Scania and the Traton Group, where he leads cutting-edge transport solutions across forestry, mining, and on-road segments — working to create the world&apos;s largest net-zero logistics ecosystem.
                  </p>
                  <p>
                    He is also the Owner and Licensed Principal Broker at <strong className="text-navy">Transworld Business Advisors of Portland</strong>, helping business owners navigate transitions, acquisitions, and sales.
                  </p>
                </div>
              </div>

              <div className="p-8 bg-crimson/5 rounded-2xl border border-crimson/10">
                <h3 className="text-xl font-heading font-bold text-navy mb-2">His Philosophy</h3>
                <blockquote className="text-lg text-navy italic leading-relaxed">
                  &ldquo;At the end of the day, we believe that we are a business of people and relationships. I try to figure out what people are good at and give them opportunities to challenge themselves and excel.&rdquo;
                </blockquote>
              </div>

              <div>
                <h2 className="text-3xl font-heading font-bold text-navy mb-6">Areas of Expertise</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {expertise.map((item) => (
                    <div key={item} className="flex items-start gap-3 p-3">
                      <CheckCircle2 className="w-5 h-5 text-crimson mt-0.5 flex-shrink-0" />
                      <span className="text-slate text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-heading font-bold text-navy mb-6">What Makes Us Different</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-crimson/10 flex items-center justify-center flex-shrink-0">
                      <Heart className="w-5 h-5 text-crimson" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy mb-1">We Implement, Not Just Advise</h4>
                      <p className="text-slate text-sm leading-relaxed">We won&apos;t hand you a report and leave it for you to figure out. We work collaboratively with your team to identify and execute solutions that stick.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-crimson/10 flex items-center justify-center flex-shrink-0">
                      <Globe className="w-5 h-5 text-crimson" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy mb-1">Deep Network of Experts</h4>
                      <p className="text-slate text-sm leading-relaxed">Robert has built a network of subject matter experts across most disciplines, ready to be brought in as partners when your challenges require specialized knowledge.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-crimson/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-5 h-5 text-crimson" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy mb-1">Results-Obsessed</h4>
                      <p className="text-slate text-sm leading-relaxed">We focus on your results and outcomes. Every engagement is measured by the tangible impact on your bottom line, your people, and your competitive position.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button href="/contact" size="lg">
                  Schedule a Strategy Session
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button href="/results" variant="outline" size="lg">
                  See Our Results
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
