'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, DollarSign, TrendingUp, Clock, ArrowRight, RotateCcw } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

function AnimatedNumber({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const duration = 800;
    const steps = 30;
    const increment = value / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.round(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function ROICalculatorPage() {
  const [revenue, setRevenue] = useState(5000000);
  const [employees, setEmployees] = useState(50);
  const [inefficiency, setInefficiency] = useState(15);
  const [investment, setInvestment] = useState(150000);
  const [showResults, setShowResults] = useState(false);

  const projectedSavings = Math.round(revenue * (inefficiency / 100) * 0.6);
  const roiPercentage = Math.round(((projectedSavings - investment) / investment) * 100);
  const paybackMonths = Math.max(1, Math.round((investment / projectedSavings) * 12));
  const savingsPerEmployee = Math.round(projectedSavings / employees);

  const handleCalculate = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setShowResults(false);
    setRevenue(5000000);
    setEmployees(50);
    setInefficiency(15);
    setInvestment(150000);
  };

  const formatCurrency = (val: number) => {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
    return `$${val.toLocaleString()}`;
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
              { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://landauadvisers.com/tools' },
              { '@type': 'ListItem', position: 3, name: 'ROI Calculator', item: 'https://landauadvisers.com/tools/roi-calculator' },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-crimson rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-gold text-sm font-semibold mb-6">
              <Calculator className="w-4 h-4" />
              Free Tool
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              ROI Calculator
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Estimate the return on investment from operational consulting. See how streamlining inefficiencies translates to real savings for your business.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-5 gap-8">
              {/* Inputs */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:col-span-3 bg-white rounded-2xl shadow-xl p-8 border border-gray-medium/30"
              >
                <h2 className="text-2xl font-heading font-bold text-navy mb-8">Enter Your Business Details</h2>

                {/* Annual Revenue */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-sm font-semibold text-navy">Annual Revenue</label>
                    <span className="text-lg font-bold text-crimson">{formatCurrency(revenue)}</span>
                  </div>
                  <input
                    type="range"
                    min={500000}
                    max={50000000}
                    step={100000}
                    value={revenue}
                    onChange={(e) => setRevenue(Number(e.target.value))}
                    className="w-full h-2 bg-gray-medium rounded-lg appearance-none cursor-pointer accent-crimson"
                  />
                  <div className="flex justify-between text-xs text-slate mt-1">
                    <span>$500K</span>
                    <span>$50M</span>
                  </div>
                </div>

                {/* Employees */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-sm font-semibold text-navy">Number of Employees</label>
                    <span className="text-lg font-bold text-crimson">{employees}</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={500}
                    step={5}
                    value={employees}
                    onChange={(e) => setEmployees(Number(e.target.value))}
                    className="w-full h-2 bg-gray-medium rounded-lg appearance-none cursor-pointer accent-crimson"
                  />
                  <div className="flex justify-between text-xs text-slate mt-1">
                    <span>5</span>
                    <span>500</span>
                  </div>
                </div>

                {/* Inefficiency */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-sm font-semibold text-navy">Estimated Inefficiency</label>
                    <span className="text-lg font-bold text-crimson">{inefficiency}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={40}
                    step={1}
                    value={inefficiency}
                    onChange={(e) => setInefficiency(Number(e.target.value))}
                    className="w-full h-2 bg-gray-medium rounded-lg appearance-none cursor-pointer accent-crimson"
                  />
                  <div className="flex justify-between text-xs text-slate mt-1">
                    <span>5%</span>
                    <span>40%</span>
                  </div>
                  <p className="text-xs text-slate mt-2">
                    Most businesses have 15-25% operational inefficiency. This represents lost revenue through waste, redundancy, and suboptimal processes.
                  </p>
                </div>

                {/* Investment */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-sm font-semibold text-navy">Consulting Investment</label>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate">$</span>
                      <input
                        type="number"
                        value={investment}
                        onChange={(e) => setInvestment(Number(e.target.value))}
                        className="w-32 px-3 py-1.5 border border-gray-medium rounded-lg text-right text-navy font-bold focus:outline-none focus:ring-2 focus:ring-crimson/30 focus:border-crimson"
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    min={25000}
                    max={1000000}
                    step={5000}
                    value={investment}
                    onChange={(e) => setInvestment(Number(e.target.value))}
                    className="w-full h-2 bg-gray-medium rounded-lg appearance-none cursor-pointer accent-crimson"
                  />
                  <div className="flex justify-between text-xs text-slate mt-1">
                    <span>$25K</span>
                    <span>$1M</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button onClick={handleCalculate} variant="primary" size="lg" className="flex-1">
                    Calculate ROI
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <Button onClick={handleReset} variant="outline" size="lg">
                    <RotateCcw className="w-5 h-5" />
                  </Button>
                </div>
              </motion.div>

              {/* Results Sidebar */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="lg:col-span-2 space-y-4"
              >
                <AnimatePresence mode="wait">
                  {showResults ? (
                    <motion.div
                      key="results"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="space-y-4"
                    >
                      {/* Projected Savings */}
                      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-medium/30 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-green-50 rounded-bl-3xl flex items-center justify-center">
                          <DollarSign className="w-8 h-8 text-green-600" />
                        </div>
                        <p className="text-sm font-semibold text-slate mb-1">Projected Annual Savings</p>
                        <p className="text-3xl font-bold text-navy">
                          <AnimatedNumber value={projectedSavings} prefix="$" />
                        </p>
                        <p className="text-xs text-slate mt-2">Based on capturing 60% of identified inefficiencies</p>
                      </div>

                      {/* ROI */}
                      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-medium/30 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-crimson/5 rounded-bl-3xl flex items-center justify-center">
                          <TrendingUp className="w-8 h-8 text-crimson" />
                        </div>
                        <p className="text-sm font-semibold text-slate mb-1">Return on Investment</p>
                        <p className="text-3xl font-bold text-crimson">
                          <AnimatedNumber value={roiPercentage} suffix="%" />
                        </p>
                        <div className="mt-3 bg-gray-light rounded-full h-3 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(roiPercentage, 100)}%` }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="h-full bg-gradient-to-r from-crimson to-crimson-light rounded-full"
                          />
                        </div>
                      </div>

                      {/* Payback Period */}
                      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-medium/30 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gold/10 rounded-bl-3xl flex items-center justify-center">
                          <Clock className="w-8 h-8 text-gold-dark" />
                        </div>
                        <p className="text-sm font-semibold text-slate mb-1">Payback Period</p>
                        <p className="text-3xl font-bold text-navy">
                          <AnimatedNumber value={paybackMonths} suffix=" months" />
                        </p>
                      </div>

                      {/* Per Employee */}
                      <div className="bg-navy rounded-2xl shadow-xl p-6 text-white">
                        <p className="text-sm font-semibold text-gold mb-1">Savings Per Employee</p>
                        <p className="text-3xl font-bold">
                          <AnimatedNumber value={savingsPerEmployee} prefix="$" suffix="/yr" />
                        </p>
                      </div>

                      {/* CTA */}
                      <div className="bg-gradient-to-br from-crimson to-crimson-dark rounded-2xl shadow-xl p-6 text-white text-center">
                        <p className="font-heading font-bold text-lg mb-2">Ready to realize these savings?</p>
                        <p className="text-sm text-white/80 mb-4">
                          Schedule a free consultation to discuss your specific situation.
                        </p>
                        <Button href="/contact" variant="secondary" size="md">
                          Schedule Consultation
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-white rounded-2xl shadow-xl p-8 border border-gray-medium/30 text-center"
                    >
                      <div className="w-16 h-16 bg-gray-light rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calculator className="w-8 h-8 text-slate" />
                      </div>
                      <h3 className="text-lg font-heading font-bold text-navy mb-2">Enter Your Details</h3>
                      <p className="text-sm text-slate">
                        Adjust the sliders and click &quot;Calculate ROI&quot; to see your projected return on consulting investment.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Methodology Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 bg-white rounded-2xl shadow-lg p-8 border border-gray-medium/30"
            >
              <h3 className="text-xl font-heading font-bold text-navy mb-4">How We Calculate This</h3>
              <div className="grid md:grid-cols-3 gap-6 text-sm text-slate">
                <div>
                  <p className="font-semibold text-navy mb-1">Projected Savings</p>
                  <p>We estimate that professional consulting can capture approximately 60% of identified operational inefficiencies within the first year through process optimization, technology improvements, and organizational restructuring.</p>
                </div>
                <div>
                  <p className="font-semibold text-navy mb-1">ROI Calculation</p>
                  <p>ROI is calculated as (Net Savings - Investment) / Investment x 100. This provides a conservative first-year estimate. Many clients see compounding returns in subsequent years.</p>
                </div>
                <div>
                  <p className="font-semibold text-navy mb-1">Payback Period</p>
                  <p>The payback period shows how quickly your investment pays for itself. Most engagements achieve payback within 3-6 months, with benefits continuing long after.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
