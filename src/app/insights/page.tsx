'use client';

import Link from 'next/link';
import { BookOpen, Clock, ArrowRight, Mail } from 'lucide-react';
import { breadcrumbSchema } from '@/lib/metadata';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const featuredArticle = {
  title: 'The Hidden Cost of Operational Inefficiency: Why Most Companies Leave 20-30% on the Table',
  excerpt: 'Most organizations operate far below their potential. The gap between current performance and what is achievable represents millions in unrealized value. Here is how to identify and capture those opportunities.',
  category: 'Operational Excellence',
  readTime: '8 min read',
  date: 'February 2025',
};

const articles = [
  {
    title: 'Leadership Is the Liberation of Talent: A Framework for Modern Leaders',
    excerpt: 'The best leaders do not create followers. They create more leaders. Explore the framework that has transformed leadership cultures across dozens of organizations.',
    category: 'Leadership',
    readTime: '6 min read',
    date: 'January 2025',
  },
  {
    title: '5 Signs Your Management System Needs a Redesign',
    excerpt: 'If your organization is running on a patchwork of inherited processes and ad-hoc solutions, it may be time for a systematic overhaul. Here are the warning signs.',
    category: 'Management Systems',
    readTime: '5 min read',
    date: 'January 2025',
  },
  {
    title: 'The Turnaround Playbook: How to Stabilize Underperforming Operations in 90 Days',
    excerpt: 'When operations are struggling, speed matters. This proven framework breaks the turnaround process into three phases that deliver results fast.',
    category: 'Operations',
    readTime: '10 min read',
    date: 'December 2024',
  },
  {
    title: 'Why Executive Coaching Is the Highest-ROI Leadership Investment',
    excerpt: 'Studies consistently show that executive coaching delivers 5-7x return on investment. Here is why, and how to maximize the impact of a coaching engagement.',
    category: 'Executive Coaching',
    readTime: '7 min read',
    date: 'December 2024',
  },
  {
    title: 'Lean Manufacturing in 2025: Beyond the Basics',
    excerpt: 'Lean principles are well-known, but most implementations fail to sustain results. The difference between success and failure lies in the management system that supports lean practices.',
    category: 'Manufacturing',
    readTime: '8 min read',
    date: 'November 2024',
  },
  {
    title: 'Building a Culture of Continuous Improvement: Lessons from 20 Years in the Field',
    excerpt: 'Culture does not change with a memo. It changes through consistent leadership behavior, visible wins, and systems that reinforce the right actions every day.',
    category: 'Culture',
    readTime: '9 min read',
    date: 'November 2024',
  },
];

const categories = ['All', 'Operational Excellence', 'Leadership', 'Manufacturing', 'Management Systems', 'Operations', 'Executive Coaching', 'Culture'];

export default function InsightsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Insights', url: '/insights' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-80 h-80 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-4">
              <BookOpen className="w-4 h-4" />
              Insights
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Ideas That Drive Results
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Practical insights on operational excellence, leadership, and business transformation from over 20 years in the field.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-navy to-navy-dark rounded-2xl shadow-xl p-8 md:p-12 text-white">
              <span className="inline-block bg-crimson/20 text-crimson-light px-3 py-1 rounded-full text-xs font-semibold mb-4">
                Featured
              </span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                {featuredArticle.title}
              </h2>
              <p className="text-gray-300 leading-relaxed mb-6 max-w-3xl">
                {featuredArticle.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
                <span>{featuredArticle.category}</span>
                <span className="w-1 h-1 bg-gray-500 rounded-full" />
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {featuredArticle.readTime}
                </span>
                <span className="w-1 h-1 bg-gray-500 rounded-full" />
                <span>{featuredArticle.date}</span>
              </div>
              <Button href="/insights" variant="primary" size="md">
                Read Article
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white border-b border-gray-medium/30">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto flex gap-2 overflow-x-auto py-4 no-scrollbar">
            {categories.map((cat, i) => (
              <button
                key={i}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  i === 0 ? 'bg-crimson text-white' : 'bg-gray-light text-slate hover:bg-gray-medium hover:text-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <article
                key={index}
                className="group bg-white rounded-xl shadow-lg border border-gray-medium/30 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Placeholder Image Area */}
                <div className="h-40 bg-gradient-to-br from-navy/5 to-navy/10 flex items-center justify-center">
                  <BookOpen className="w-10 h-10 text-navy/20" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-crimson bg-crimson/10 px-2 py-0.5 rounded-full">
                      {article.category}
                    </span>
                    <span className="text-xs text-slate flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-heading font-bold text-navy mb-2 group-hover:text-crimson transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate leading-relaxed line-clamp-3 mb-4">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate">{article.date}</span>
                    <span className="text-sm font-semibold text-crimson group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      Read <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 bg-crimson/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8 text-crimson" />
            </div>
            <h2 className="text-3xl font-heading font-bold text-navy mb-4">
              Get Insights Delivered
            </h2>
            <p className="text-slate mb-8 leading-relaxed">
              Join business leaders who receive our monthly insights on operational excellence, leadership, and transformation. No spam, just practical wisdom.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-crimson/30 focus:border-crimson"
              />
              <Button type="submit" variant="primary" size="md">
                Subscribe
              </Button>
            </form>
            <p className="text-xs text-slate mt-3">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
