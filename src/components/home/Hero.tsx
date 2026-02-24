'use client';

import { ArrowRight, Play } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-navy" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-crimson rounded-full blur-[200px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold rounded-full blur-[150px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Text */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-gold text-sm font-medium mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              Portland&apos;s Trusted Management Consulting Firm
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-white leading-[1.1]">
              We Don&apos;t Hand You a Report and{' '}
              <span className="text-gold">Walk Away</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-gray-300 leading-relaxed max-w-xl">
              Over 25 years of driving operational excellence, developing leaders, and transforming businesses across North America. We implement. We deliver results. We&apos;ve saved our clients more than $100 million.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button href="/contact" size="lg" variant="primary">
                Schedule a Strategy Session
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button href="/results" size="lg" variant="outline" className="border-white/30 text-white hover:bg-white hover:text-navy">
                See Our Results
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex items-center gap-8 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="text-3xl font-heading font-bold text-gold">$100M+</div>
                <div className="text-sm text-gray-400 leading-tight">Saved for<br />Our Clients</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="flex items-center gap-3">
                <div className="text-3xl font-heading font-bold text-gold">25+</div>
                <div className="text-sm text-gray-400 leading-tight">Years of<br />Experience</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="flex items-center gap-3">
                <div className="text-3xl font-heading font-bold text-gold">200+</div>
                <div className="text-sm text-gray-400 leading-tight">Projects<br />Delivered</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="hidden lg:block relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Decorative circles */}
              <div className="absolute inset-0 rounded-full border border-white/10 animate-pulse" />
              <div className="absolute inset-8 rounded-full border border-white/10" />
              <div className="absolute inset-16 rounded-full border border-gold/20" />

              {/* Center content */}
              <div className="absolute inset-24 rounded-full bg-gradient-to-br from-crimson to-crimson-dark flex items-center justify-center shadow-2xl">
                <div className="text-center text-white p-4">
                  <Play className="w-12 h-12 mx-auto mb-2 opacity-80" />
                  <p className="text-sm font-medium opacity-80">Watch Our Story</p>
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute top-8 right-0 bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-xl border border-white/10">
                <div className="text-gold text-2xl font-bold font-heading">34%</div>
                <div className="text-white/70 text-xs">Avg. Revenue Increase</div>
              </div>
              <div className="absolute bottom-8 left-0 bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-xl border border-white/10">
                <div className="text-gold text-2xl font-bold font-heading">6 mo</div>
                <div className="text-white/70 text-xs">Typical Engagement</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
