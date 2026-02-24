'use client';

import { Star, Quote } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const testimonials = [
  {
    quote: 'Robert transformed our manufacturing operations in ways we didn\'t think were possible. His hands-on approach and refusal to just hand over a report made all the difference.',
    author: 'VP of Operations',
    company: 'Multi-Facility Manufacturer',
    industry: 'Manufacturing',
    result: '40% reduction in operational costs',
  },
  {
    quote: 'The leadership development program Robert designed for our executive team has fundamentally changed how we operate. Our leaders are more aligned, more effective, and more confident.',
    author: 'Chief Executive Officer',
    company: 'Regional Healthcare Provider',
    industry: 'Healthcare',
    result: 'Executive team alignment achieved in 90 days',
  },
  {
    quote: 'Any individual or organization wanting to transform both personally and professionally would be fortunate to have Robert in their corner. He brings a rare combination of emotional intelligence and systems thinking.',
    author: 'Senior Executive',
    company: 'Pacific Northwest Enterprise',
    industry: 'Professional Services',
    result: 'Cultural transformation across 5 locations',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-navy relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-crimson/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[80px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Client Success"
          title="What Our Clients Say"
          description="Real results from real engagements. Our clients' success is the best measure of our work."
          dark
        />

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-gold/30 transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-gold/30 mb-4" />

              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="pt-4 border-t border-white/10">
                <p className="text-white font-semibold text-sm">{testimonial.author}</p>
                <p className="text-gray-400 text-xs mt-0.5">{testimonial.company}</p>
                <div className="mt-3 inline-flex items-center px-3 py-1 bg-gold/10 rounded-full">
                  <span className="text-gold text-xs font-medium">{testimonial.result}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
