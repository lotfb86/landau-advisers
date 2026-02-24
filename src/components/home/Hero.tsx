'use client';

import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
          alt="Modern office environment"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-navy/30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Text */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-gold text-sm font-medium mb-8 backdrop-blur-sm border border-white/10">
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              Portland&apos;s Trusted Management Consulting Firm
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-white leading-[1.1]">
              We Don&apos;t Hand You a Report and{' '}
              <span className="text-gold">Walk Away</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-gray-300 leading-relaxed max-w-xl">
              Over 20 years leading Sales, Operations, HR, and Finance initiatives across North America. We implement. We deliver results. We&apos;ve saved our clients more than $100 million.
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

            {/* Trust indicators - only verified claims */}
            <div className="mt-12 flex items-center gap-8 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="text-3xl font-heading font-bold text-gold">$100M+</div>
                <div className="text-sm text-gray-400 leading-tight">Saved for<br />Our Clients</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="flex items-center gap-3">
                <div className="text-3xl font-heading font-bold text-gold">20+</div>
                <div className="text-sm text-gray-400 leading-tight">Years of<br />Experience</div>
              </div>
            </div>
          </div>

          {/* Right Column - Accent Image */}
          <div className="hidden lg:block relative">
            <div className="relative">
              {/* Main image card */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1470&auto=format&fit=crop"
                  alt="Business professionals collaborating on strategy"
                  width={580}
                  height={420}
                  className="object-cover w-full h-[420px]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              </div>

              {/* Floating credential card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-5 shadow-2xl max-w-[240px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-crimson/10 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-crimson" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-navy">Hands-On</div>
                    <div className="text-xs text-slate">Implementation</div>
                  </div>
                </div>
                <p className="text-xs text-slate leading-relaxed">We work alongside your team — not from the sidelines.</p>
              </div>

              {/* Decorative gold accent */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-gold/30 rounded-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
