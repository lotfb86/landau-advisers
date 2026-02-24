'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardCheck, ChevronRight, ChevronLeft, BarChart3, ArrowRight, RotateCcw } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const categories = [
  {
    name: 'Revenue Growth',
    color: '#9B1B30',
    questions: [
      'How consistent is your revenue growth year over year?',
      'How diversified are your revenue streams?',
      'How strong is your sales pipeline and forecasting accuracy?',
    ],
  },
  {
    name: 'Operational Efficiency',
    color: '#C5A572',
    questions: [
      'How streamlined are your core business processes?',
      'How effectively do you utilize technology and automation?',
      'How well do you manage waste and redundancy?',
    ],
  },
  {
    name: 'Leadership Effectiveness',
    color: '#1B2A4A',
    questions: [
      'How aligned is your leadership team on strategic priorities?',
      'How effectively do leaders develop and retain talent?',
      'How well does leadership communicate vision and goals?',
    ],
  },
  {
    name: 'Customer Satisfaction',
    color: '#2A3F6A',
    questions: [
      'How high is your customer retention rate?',
      'How effectively do you collect and act on customer feedback?',
      'How strong is your net promoter score or customer referral rate?',
    ],
  },
  {
    name: 'Financial Health',
    color: '#C42847',
    questions: [
      'How healthy are your profit margins compared to industry benchmarks?',
      'How strong is your cash flow management?',
      'How well do you manage debt and financial risk?',
    ],
  },
  {
    name: 'Innovation & Adaptability',
    color: '#A8875A',
    questions: [
      'How quickly does your organization adapt to market changes?',
      'How actively do you invest in innovation and R&D?',
      'How well do you anticipate and prepare for industry disruptions?',
    ],
  },
];

function RadarChart({ scores }: { scores: number[] }) {
  const size = 300;
  const center = size / 2;
  const radius = 120;
  const levels = 5;
  const angleStep = (Math.PI * 2) / categories.length;

  const getPoint = (index: number, value: number) => {
    const angle = angleStep * index - Math.PI / 2;
    const r = (value / 5) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const gridLines = [];
  for (let level = 1; level <= levels; level++) {
    const points = categories.map((_, i) => {
      const p = getPoint(i, level);
      return `${p.x},${p.y}`;
    });
    gridLines.push(points.join(' '));
  }

  const dataPoints = scores.map((score, i) => {
    const p = getPoint(i, score);
    return `${p.x},${p.y}`;
  });

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[340px] mx-auto">
      {/* Grid */}
      {gridLines.map((points, i) => (
        <polygon
          key={i}
          points={points}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="1"
          opacity={0.6}
        />
      ))}

      {/* Axis lines */}
      {categories.map((_, i) => {
        const p = getPoint(i, 5);
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={p.x}
            y2={p.y}
            stroke="#E2E8F0"
            strokeWidth="1"
          />
        );
      })}

      {/* Data polygon */}
      <motion.polygon
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        points={dataPoints.join(' ')}
        fill="rgba(155, 27, 48, 0.15)"
        stroke="#9B1B30"
        strokeWidth="2.5"
        style={{ transformOrigin: 'center' }}
      />

      {/* Data points */}
      {scores.map((score, i) => {
        const p = getPoint(i, score);
        return (
          <motion.circle
            key={i}
            initial={{ opacity: 0, r: 0 }}
            animate={{ opacity: 1, r: 5 }}
            transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
            cx={p.x}
            cy={p.y}
            fill="#9B1B30"
            stroke="white"
            strokeWidth="2"
          />
        );
      })}

      {/* Labels */}
      {categories.map((cat, i) => {
        const labelRadius = radius + 30;
        const angle = angleStep * i - Math.PI / 2;
        const x = center + labelRadius * Math.cos(angle);
        const y = center + labelRadius * Math.sin(angle);
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-[9px] font-semibold fill-navy"
          >
            {cat.name.split(' ').map((word, wi) => (
              <tspan key={wi} x={x} dy={wi === 0 ? 0 : 11}>
                {word}
              </tspan>
            ))}
          </text>
        );
      })}
    </svg>
  );
}

function getOverallRating(score: number): { label: string; color: string; description: string } {
  if (score >= 85) return { label: 'Elite', color: 'text-green-600', description: 'Your business demonstrates exceptional health across all dimensions. Focus on maintaining your edge and exploring new growth opportunities.' };
  if (score >= 65) return { label: 'Strong', color: 'text-blue-600', description: 'Your business is performing well with some areas for optimization. Targeted improvements could unlock significant additional value.' };
  if (score >= 45) return { label: 'Needs Improvement', color: 'text-gold-dark', description: 'Several areas require attention to strengthen your competitive position. A structured improvement plan could yield substantial returns.' };
  return { label: 'Critical', color: 'text-crimson', description: 'Immediate action is needed in multiple areas. Professional guidance can help prioritize and address the most impactful opportunities.' };
}

export default function BusinessHealthScorecardPage() {
  const [currentCategory, setCurrentCategory] = useState(0);
  const [answers, setAnswers] = useState<number[][]>(
    categories.map(() => [0, 0, 0])
  );
  const [completed, setCompleted] = useState(false);

  const handleAnswer = (questionIndex: number, value: number) => {
    const newAnswers = [...answers];
    newAnswers[currentCategory] = [...newAnswers[currentCategory]];
    newAnswers[currentCategory][questionIndex] = value;
    setAnswers(newAnswers);
  };

  const categoryScores = answers.map(
    (catAnswers) => catAnswers.reduce((sum, a) => sum + a, 0) / catAnswers.length
  );

  const overallScore = Math.round(
    (categoryScores.reduce((sum, s) => sum + s, 0) / categories.length) * 20
  );

  const canProceed = answers[currentCategory].every((a) => a > 0);
  const isLastCategory = currentCategory === categories.length - 1;

  const handleNext = () => {
    if (isLastCategory) {
      setCompleted(true);
    } else {
      setCurrentCategory((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setCurrentCategory(0);
    setAnswers(categories.map(() => [0, 0, 0]));
    setCompleted(false);
  };

  const rating = getOverallRating(overallScore);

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
              { '@type': 'ListItem', position: 3, name: 'Business Health Scorecard', item: 'https://landauadvisers.com/tools/business-health-scorecard' },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-gold text-sm font-semibold mb-6">
              <ClipboardCheck className="w-4 h-4" />
              Free Assessment
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Business Health Scorecard
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Evaluate your organization across 6 critical dimensions. Get a comprehensive view of strengths and areas for improvement in under 5 minutes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Assessment */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {!completed ? (
                <motion.div
                  key={`cat-${currentCategory}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="flex justify-between text-sm text-slate mb-2">
                      <span>Category {currentCategory + 1} of {categories.length}</span>
                      <span>{Math.round(((currentCategory) / categories.length) * 100)}% Complete</span>
                    </div>
                    <div className="bg-gray-medium rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentCategory) / categories.length) * 100}%` }}
                        className="h-full bg-gradient-to-r from-crimson to-crimson-light rounded-full"
                      />
                    </div>
                  </div>

                  {/* Category Card */}
                  <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-gray-medium/30">
                    <div className="flex items-center gap-3 mb-8">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: categories[currentCategory].color }}
                      />
                      <h2 className="text-2xl font-heading font-bold text-navy">
                        {categories[currentCategory].name}
                      </h2>
                    </div>

                    {categories[currentCategory].questions.map((question, qi) => (
                      <div key={qi} className="mb-8 last:mb-0">
                        <p className="text-navy font-medium mb-4">
                          {qi + 1}. {question}
                        </p>
                        <div className="flex gap-3">
                          {[1, 2, 3, 4, 5].map((value) => (
                            <button
                              key={value}
                              onClick={() => handleAnswer(qi, value)}
                              className={`flex-1 py-3 px-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                                answers[currentCategory][qi] === value
                                  ? 'bg-crimson text-white shadow-lg scale-105'
                                  : 'bg-gray-light text-slate hover:bg-gray-medium hover:text-navy'
                              }`}
                            >
                              {value}
                            </button>
                          ))}
                        </div>
                        <div className="flex justify-between text-xs text-slate mt-1.5 px-1">
                          <span>Poor</span>
                          <span>Excellent</span>
                        </div>
                      </div>
                    ))}

                    {/* Navigation */}
                    <div className="flex justify-between items-center mt-10 pt-6 border-t border-gray-medium/30">
                      <button
                        onClick={() => setCurrentCategory((prev) => Math.max(0, prev - 1))}
                        disabled={currentCategory === 0}
                        className="inline-flex items-center gap-2 text-slate hover:text-navy disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                        Previous
                      </button>
                      <Button
                        onClick={handleNext}
                        variant="primary"
                        disabled={!canProceed}
                      >
                        {isLastCategory ? 'See Results' : 'Next Category'}
                        <ChevronRight className="w-5 h-5 ml-1" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Results Header */}
                  <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-4">
                      Your Business Health Results
                    </h2>
                    <p className="text-lg text-slate">
                      Here&apos;s a comprehensive view of your organization&apos;s performance.
                    </p>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-8">
                    {/* Radar Chart */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-medium/30">
                      <h3 className="text-xl font-heading font-bold text-navy mb-6 text-center">
                        Performance Radar
                      </h3>
                      <RadarChart scores={categoryScores} />
                    </div>

                    {/* Score Summary */}
                    <div className="space-y-4">
                      {/* Overall Score */}
                      <div className="bg-navy rounded-2xl shadow-xl p-8 text-white text-center">
                        <p className="text-sm font-semibold text-gold mb-2">Overall Score</p>
                        <motion.p
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.3 }}
                          className="text-6xl font-bold mb-2"
                        >
                          {overallScore}
                          <span className="text-2xl text-gray-400">/100</span>
                        </motion.p>
                        <p className={`text-xl font-heading font-bold ${rating.color}`}>
                          {rating.label}
                        </p>
                        <p className="text-sm text-gray-300 mt-3 leading-relaxed">
                          {rating.description}
                        </p>
                      </div>

                      {/* Category Breakdown */}
                      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-medium/30">
                        <h3 className="text-lg font-heading font-bold text-navy mb-4">Category Scores</h3>
                        {categories.map((cat, i) => (
                          <div key={i} className="mb-3 last:mb-0">
                            <div className="flex justify-between text-sm mb-1">
                              <span className="font-medium text-navy">{cat.name}</span>
                              <span className="font-bold text-navy">{(categoryScores[i] * 20).toFixed(0)}%</span>
                            </div>
                            <div className="bg-gray-light rounded-full h-2.5 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${categoryScores[i] * 20}%` }}
                                transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                                className="h-full rounded-full"
                                style={{ backgroundColor: cat.color }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-12 bg-gradient-to-br from-crimson to-crimson-dark rounded-2xl shadow-xl p-10 text-white text-center"
                  >
                    <h3 className="text-2xl font-heading font-bold mb-3">
                      Want a Detailed Action Plan?
                    </h3>
                    <p className="text-white/80 max-w-2xl mx-auto mb-6">
                      Get a personalized roadmap to address your lowest-scoring areas and unlock your organization&apos;s full potential. Schedule a free consultation with Robert Landau.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button href="/contact" variant="secondary" size="lg">
                        Get Your Action Plan
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                      <Button onClick={handleReset} variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-crimson">
                        <RotateCcw className="w-5 h-5 mr-2" />
                        Retake Assessment
                      </Button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
