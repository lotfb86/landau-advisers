'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { PiggyBank, ArrowRight, Settings, Monitor, Users, RotateCcw } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const complexityMultipliers = {
  low: { conservative: 0.08, aggressive: 0.15 },
  medium: { conservative: 0.12, aggressive: 0.22 },
  high: { conservative: 0.18, aggressive: 0.32 },
};

function BarChart({
  data,
}: {
  data: { label: string; conservative: number; aggressive: number; color: string }[];
}) {
  const maxVal = Math.max(...data.flatMap((d) => [d.conservative, d.aggressive]));

  return (
    <div className="space-y-6">
      {data.map((item, i) => (
        <div key={i}>
          <p className="text-sm font-semibold text-navy mb-2">{item.label}</p>
          {/* Conservative */}
          <div className="flex items-center gap-3 mb-1.5">
            <span className="text-xs text-slate w-24 text-right">Conservative</span>
            <div className="flex-1 bg-gray-light rounded-full h-6 overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(item.conservative / maxVal) * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="h-full rounded-full flex items-center justify-end pr-2"
                style={{ backgroundColor: item.color, opacity: 0.7 }}
              >
                <span className="text-xs font-bold text-white whitespace-nowrap">
                  ${(item.conservative / 1000).toFixed(0)}K
                </span>
              </motion.div>
            </div>
          </div>
          {/* Aggressive */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate w-24 text-right">Aggressive</span>
            <div className="flex-1 bg-gray-light rounded-full h-6 overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(item.aggressive / maxVal) * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.15 + 0.1 }}
                className="h-full rounded-full flex items-center justify-end pr-2"
                style={{ backgroundColor: item.color }}
              >
                <span className="text-xs font-bold text-white whitespace-nowrap">
                  ${(item.aggressive / 1000).toFixed(0)}K
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CostSavingsEstimatorPage() {
  const [overhead, setOverhead] = useState(2000000);
  const [employees, setEmployees] = useState(75);
  const [techSpend, setTechSpend] = useState(300000);
  const [complexity, setComplexity] = useState<'low' | 'medium' | 'high'>('medium');
  const [showResults, setShowResults] = useState(false);

  const mult = complexityMultipliers[complexity];

  const processOptConservative = Math.round(overhead * mult.conservative * 0.45);
  const processOptAggressive = Math.round(overhead * mult.aggressive * 0.45);

  const techModConservative = Math.round(techSpend * mult.conservative * 2.2);
  const techModAggressive = Math.round(techSpend * mult.aggressive * 2.2);

  const orgRestructConservative = Math.round(employees * 3200 * mult.conservative);
  const orgRestructAggressive = Math.round(employees * 3200 * mult.aggressive);

  const totalConservative = processOptConservative + techModConservative + orgRestructConservative;
  const totalAggressive = processOptAggressive + techModAggressive + orgRestructAggressive;

  const chartData = [
    {
      label: 'Process Optimization',
      conservative: processOptConservative,
      aggressive: processOptAggressive,
      color: '#9B1B30',
    },
    {
      label: 'Technology Modernization',
      conservative: techModConservative,
      aggressive: techModAggressive,
      color: '#1B2A4A',
    },
    {
      label: 'Organizational Restructuring',
      conservative: orgRestructConservative,
      aggressive: orgRestructAggressive,
      color: '#C5A572',
    },
  ];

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
              { '@type': 'ListItem', position: 3, name: 'Cost Savings Estimator', item: 'https://landauadvisers.com/tools/cost-savings-estimator' },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-10 left-20 w-80 h-80 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-gold text-sm font-semibold mb-6">
              <PiggyBank className="w-4 h-4" />
              Free Tool
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Cost Savings Estimator
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Discover where your organization is leaving money on the table. Get conservative and aggressive savings estimates across three key areas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Estimator */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Inputs */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-2xl shadow-xl p-8 border border-gray-medium/30"
              >
                <h2 className="text-2xl font-heading font-bold text-navy mb-8">Your Business Profile</h2>

                {/* Annual Overhead */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-sm font-semibold text-navy">Annual Overhead Costs</label>
                    <span className="text-lg font-bold text-crimson">{formatCurrency(overhead)}</span>
                  </div>
                  <input
                    type="range"
                    min={500000}
                    max={20000000}
                    step={100000}
                    value={overhead}
                    onChange={(e) => setOverhead(Number(e.target.value))}
                    className="w-full h-2 bg-gray-medium rounded-lg appearance-none cursor-pointer accent-crimson"
                  />
                  <div className="flex justify-between text-xs text-slate mt-1">
                    <span>$500K</span>
                    <span>$20M</span>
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
                    min={10}
                    max={500}
                    step={5}
                    value={employees}
                    onChange={(e) => setEmployees(Number(e.target.value))}
                    className="w-full h-2 bg-gray-medium rounded-lg appearance-none cursor-pointer accent-crimson"
                  />
                  <div className="flex justify-between text-xs text-slate mt-1">
                    <span>10</span>
                    <span>500</span>
                  </div>
                </div>

                {/* Tech Spend */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-sm font-semibold text-navy">Annual Technology Spend</label>
                    <span className="text-lg font-bold text-crimson">{formatCurrency(techSpend)}</span>
                  </div>
                  <input
                    type="range"
                    min={50000}
                    max={5000000}
                    step={25000}
                    value={techSpend}
                    onChange={(e) => setTechSpend(Number(e.target.value))}
                    className="w-full h-2 bg-gray-medium rounded-lg appearance-none cursor-pointer accent-crimson"
                  />
                  <div className="flex justify-between text-xs text-slate mt-1">
                    <span>$50K</span>
                    <span>$5M</span>
                  </div>
                </div>

                {/* Process Complexity */}
                <div className="mb-8">
                  <label className="text-sm font-semibold text-navy block mb-3">Process Complexity</label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['low', 'medium', 'high'] as const).map((level) => (
                      <button
                        key={level}
                        onClick={() => setComplexity(level)}
                        className={`py-3 px-4 rounded-xl text-sm font-semibold capitalize transition-all duration-200 cursor-pointer ${
                          complexity === level
                            ? 'bg-crimson text-white shadow-lg'
                            : 'bg-gray-light text-slate hover:bg-gray-medium hover:text-navy'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-slate mt-2">
                    Higher complexity typically means more savings opportunities from streamlining.
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button onClick={() => setShowResults(true)} variant="primary" size="lg" className="flex-1">
                    Estimate Savings
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <Button
                    onClick={() => {
                      setShowResults(false);
                      setOverhead(2000000);
                      setEmployees(75);
                      setTechSpend(300000);
                      setComplexity('medium');
                    }}
                    variant="outline"
                    size="lg"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </Button>
                </div>
              </motion.div>

              {/* Results */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="space-y-6"
              >
                {showResults ? (
                  <>
                    {/* Total Savings */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-medium/30">
                      <h3 className="text-xl font-heading font-bold text-navy mb-6">Estimated Annual Savings</h3>
                      <div className="grid grid-cols-2 gap-6 mb-8">
                        <div className="bg-gray-light rounded-xl p-4 text-center">
                          <p className="text-xs font-semibold text-slate mb-1 uppercase tracking-wider">Conservative</p>
                          <motion.p
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-2xl md:text-3xl font-bold text-navy"
                          >
                            {formatCurrency(totalConservative)}
                          </motion.p>
                        </div>
                        <div className="bg-crimson/5 rounded-xl p-4 text-center border border-crimson/20">
                          <p className="text-xs font-semibold text-crimson mb-1 uppercase tracking-wider">Aggressive</p>
                          <motion.p
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 }}
                            className="text-2xl md:text-3xl font-bold text-crimson"
                          >
                            {formatCurrency(totalAggressive)}
                          </motion.p>
                        </div>
                      </div>
                      <BarChart data={chartData} />
                    </div>

                    {/* Breakdown Cards */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-medium/30 text-center">
                        <Settings className="w-6 h-6 text-crimson mx-auto mb-2" />
                        <p className="text-xs font-semibold text-slate">Process</p>
                        <p className="text-sm font-bold text-navy">{Math.round((processOptConservative / totalConservative) * 100)}%</p>
                      </div>
                      <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-medium/30 text-center">
                        <Monitor className="w-6 h-6 text-navy mx-auto mb-2" />
                        <p className="text-xs font-semibold text-slate">Technology</p>
                        <p className="text-sm font-bold text-navy">{Math.round((techModConservative / totalConservative) * 100)}%</p>
                      </div>
                      <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-medium/30 text-center">
                        <Users className="w-6 h-6 text-gold-dark mx-auto mb-2" />
                        <p className="text-xs font-semibold text-slate">People</p>
                        <p className="text-sm font-bold text-navy">{Math.round((orgRestructConservative / totalConservative) * 100)}%</p>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="bg-gradient-to-br from-navy to-navy-dark rounded-2xl shadow-xl p-8 text-white text-center">
                      <p className="font-heading font-bold text-xl mb-2">
                        Ready to Capture These Savings?
                      </p>
                      <p className="text-sm text-gray-300 mb-6">
                        These are estimates. A tailored assessment can pinpoint exactly where your biggest opportunities lie.
                      </p>
                      <Button href="/contact" variant="primary" size="lg">
                        Schedule a Free Assessment
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="bg-white rounded-2xl shadow-xl p-10 border border-gray-medium/30 text-center h-full flex flex-col items-center justify-center">
                    <div className="w-20 h-20 bg-gray-light rounded-full flex items-center justify-center mx-auto mb-6">
                      <PiggyBank className="w-10 h-10 text-slate" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-navy mb-3">
                      See Your Savings Potential
                    </h3>
                    <p className="text-slate max-w-sm">
                      Enter your business details on the left and click &quot;Estimate Savings&quot; to see a breakdown of potential cost savings across three key categories.
                    </p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
