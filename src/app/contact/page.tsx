'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Linkedin, Send, Clock, ChevronDown, ChevronUp, ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const faqs = [
  {
    question: 'What does a typical engagement look like?',
    answer: 'Every engagement is tailored to your specific needs. We start with a comprehensive assessment, develop a strategic roadmap, and then work alongside your team to implement changes. Typical engagements range from 3 to 12 months, depending on scope and complexity.',
  },
  {
    question: 'How are your fees structured?',
    answer: 'We offer flexible fee structures including project-based pricing, retainer arrangements, and performance-based models where our compensation is tied to measurable results. We are happy to discuss the best approach for your situation during an initial consultation.',
  },
  {
    question: 'Do you work with businesses outside of Oregon?',
    answer: 'Absolutely. While we are based in Portland, OR, we work with clients across the United States and internationally. Many engagements combine on-site visits with remote collaboration for maximum efficiency.',
  },
  {
    question: 'What industries do you specialize in?',
    answer: 'Our core expertise spans manufacturing, healthcare, transportation, and logistics. However, the operational excellence and leadership development principles we apply are universal and have been successfully implemented across diverse industries.',
  },
  {
    question: 'How quickly can we expect to see results?',
    answer: 'Many clients see measurable improvements within the first 30-60 days. Quick wins are identified early to build momentum, while more transformative changes typically manifest over 3-6 months. We focus on sustainable, long-term results rather than temporary fixes.',
  },
  {
    question: 'What makes Landau Advisers different from other consulting firms?',
    answer: 'Robert Landau does not just advise. He implements. With over 20 years of hands-on leadership experience including serving as CEO of LOTS Group Canada, he brings an operator\'s perspective to every engagement. We work in the trenches with your team, not from an ivory tower.',
  },
];

const services = [
  'Operational Excellence',
  'Leadership Development',
  'Executive Coaching',
  'Operations Turnaround',
  'Management System Redesign',
  'Training & Development',
  'Not sure yet',
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://landauadvisers.com/' },
              { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://landauadvisers.com/contact' },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-72 h-72 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-60 h-60 bg-crimson rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase mb-4 text-gold">
              Get In Touch
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Let&apos;s Start a Conversation
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Ready to transform your organization? Reach out for a complimentary consultation. We respond within one business day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form + Sidebar */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-2"
            >
              {submitted ? (
                <div className="bg-white rounded-2xl shadow-xl p-12 border border-gray-medium/30 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                  >
                    <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-6" />
                  </motion.div>
                  <h2 className="text-3xl font-heading font-bold text-navy mb-4">Thank You!</h2>
                  <p className="text-lg text-slate max-w-md mx-auto mb-8">
                    Your message has been received. Robert will personally review your inquiry and respond within one business day.
                  </p>
                  <Button href="/" variant="primary" size="lg">
                    Return Home
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-gray-medium/30"
                >
                  <h2 className="text-2xl font-heading font-bold text-navy mb-8">Send Us a Message</h2>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-navy mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-crimson/30 focus:border-crimson transition-colors"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-navy mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-crimson/30 focus:border-crimson transition-colors"
                        placeholder="john@company.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-semibold text-navy mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-crimson/30 focus:border-crimson transition-colors"
                        placeholder="Acme Industries"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-navy mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-crimson/30 focus:border-crimson transition-colors"
                        placeholder="(503) 555-0100"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="service" className="block text-sm font-semibold text-navy mb-2">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-crimson/30 focus:border-crimson transition-colors bg-white"
                    >
                      <option value="">Select a service...</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-8">
                    <label htmlFor="message" className="block text-sm font-semibold text-navy mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-crimson/30 focus:border-crimson transition-colors resize-none"
                      placeholder="Tell us about your business challenges and goals..."
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Send Message
                    <Send className="w-5 h-5 ml-2" />
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-6"
            >
              {/* Contact Info */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-medium/30">
                <h3 className="text-lg font-heading font-bold text-navy mb-6">Contact Information</h3>
                <div className="space-y-5">
                  <a
                    href="tel:+15034751199"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-crimson/10 flex items-center justify-center flex-shrink-0 group-hover:bg-crimson/20 transition-colors">
                      <Phone className="w-5 h-5 text-crimson" />
                    </div>
                    <div>
                      <p className="text-sm text-slate">Phone</p>
                      <p className="font-semibold text-navy group-hover:text-crimson transition-colors">(503) 475-1199</p>
                    </div>
                  </a>
                  <a
                    href="mailto:robert@landauadvisers.com"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-crimson/10 flex items-center justify-center flex-shrink-0 group-hover:bg-crimson/20 transition-colors">
                      <Mail className="w-5 h-5 text-crimson" />
                    </div>
                    <div>
                      <p className="text-sm text-slate">Email</p>
                      <p className="font-semibold text-navy group-hover:text-crimson transition-colors">robert@landauadvisers.com</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-crimson/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-crimson" />
                    </div>
                    <div>
                      <p className="text-sm text-slate">Location</p>
                      <p className="font-semibold text-navy">Portland, Oregon</p>
                      <p className="text-sm text-slate">Serving clients nationwide</p>
                    </div>
                  </div>
                  <a
                    href="https://www.linkedin.com/in/robertklandau/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-crimson/10 flex items-center justify-center flex-shrink-0 group-hover:bg-crimson/20 transition-colors">
                      <Linkedin className="w-5 h-5 text-crimson" />
                    </div>
                    <div>
                      <p className="text-sm text-slate">LinkedIn</p>
                      <p className="font-semibold text-navy group-hover:text-crimson transition-colors">Robert Landau</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-medium/30">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-crimson" />
                  <h3 className="text-lg font-heading font-bold text-navy">Response Time</h3>
                </div>
                <p className="text-slate text-sm leading-relaxed">
                  We respond to all inquiries within one business day. For urgent matters, please call directly.
                </p>
              </div>

              {/* Map Placeholder */}
              <div className="bg-white rounded-2xl shadow-xl border border-gray-medium/30 overflow-hidden">
                <div className="bg-gradient-to-br from-navy/5 to-navy/10 h-48 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-crimson mx-auto mb-2" />
                    <p className="text-sm font-semibold text-navy">Portland, OR</p>
                    <p className="text-xs text-slate">Pacific Northwest</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <SectionHeading
              label="Frequently Asked Questions"
              title="Working With Landau Advisers"
              description="Answers to common questions about our consulting process, pricing, and approach."
            />

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-gray-light rounded-xl border border-gray-medium/30 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                  >
                    <span className="font-semibold text-navy pr-4">{faq.question}</span>
                    {openFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-crimson flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate flex-shrink-0" />
                    )}
                  </button>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="px-5 pb-5"
                    >
                      <p className="text-slate leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
