import { ArrowRight, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import {
  ShoppingCart,
  Stethoscope,
  Building2,
  GraduationCap,
  Truck,
  Landmark,
  Factory,
} from 'lucide-react';

const INDUSTRIES = [
  {
    title: 'E-Commerce',
    subtitle: '30% Conversion Boost',
    description: 'AI-powered product recommendations, smart search, and dynamic pricing to maximize sales.',
    icon: ShoppingCart,
    percentage: 92,
    accent: '#F4845F',
    panel: '#FFF3ED',
    features: ['Smart Recommendations', 'AI Search', 'Dynamic Pricing'],
  },
  {
    title: 'Healthcare',
    subtitle: '40% Faster Diagnosis',
    description: 'AI diagnostics, patient insights, and smart medical records for better healthcare outcomes.',
    icon: Stethoscope,
    percentage: 88,
    accent: '#6BBF7A',
    panel: '#EDFBF0',
    features: ['AI Diagnostics', 'Patient Insights', 'Smart Records'],
  },
  {
    title: 'Real Estate',
    subtitle: '35% Lead Increase',
    description: 'Property matching, price prediction, and virtual tours powered by AI technology.',
    icon: Building2,
    percentage: 85,
    accent: '#6EB5FF',
    panel: '#EDF5FF',
    features: ['Property Matching', 'Price Prediction', 'Virtual Tours'],
  },
  {
    title: 'Education',
    subtitle: '50% Engagement Rise',
    description: 'Adaptive learning paths, AI tutoring, and smart assessments for modern education.',
    icon: GraduationCap,
    percentage: 90,
    accent: '#E882B4',
    panel: '#FDF0F7',
    features: ['Adaptive Learning', 'AI Tutoring', 'Smart Assessments'],
  },
  {
    title: 'Logistics',
    subtitle: '25% Cost Reduction',
    description: 'Route optimization, demand forecasting, and fleet management with AI intelligence.',
    icon: Truck,
    percentage: 82,
    accent: '#F59E0B',
    panel: '#FEF8E8',
    features: ['Route Optimization', 'Demand Forecast', 'Fleet Management'],
  },
  {
    title: 'Finance',
    subtitle: '60% Fraud Detection',
    description: 'Risk analysis, fraud detection, and smart banking solutions powered by AI.',
    icon: Landmark,
    percentage: 95,
    accent: '#A78BFA',
    panel: '#F5F0FF',
    features: ['Risk Analysis', 'Fraud Detection', 'Smart Banking'],
  },
  {
    title: 'Manufacturing',
    subtitle: '45% Efficiency Gain',
    description: 'Predictive maintenance, quality control, and smart production line automation.',
    icon: Factory,
    percentage: 87,
    accent: '#EC4899',
    panel: '#FDF2F8',
    features: ['Predictive Maintenance', 'Quality Control', 'Smart Automation'],
  },
];

const circumference = 2 * Math.PI * 34;

function CircleCard({ industry, index }: { industry: typeof INDUSTRIES[0]; index: number }) {
  const Icon = industry.icon;
  const strokeDashoffset = circumference - (industry.percentage / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.5 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.1, y: -8, transition: { duration: 0.3 } }}
      className="flex flex-col items-center cursor-pointer group"
    >
      <div className="relative w-20 h-20 mb-2">
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="3" />
          <motion.circle
            cx="40" cy="40" r="34" fill="none" stroke={industry.accent} strokeWidth="3" strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5 + index * 0.12, ease: "easeOut" }}
          />
        </svg>
        <motion.div
          className="absolute inset-2.5 rounded-full flex flex-col items-center justify-center"
          style={{ backgroundColor: industry.panel, border: '2px solid #000' }}
          whileHover={{ boxShadow: `0 0 25px ${industry.accent}60` }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 + index * 0.12, type: "spring", stiffness: 150 }}
          >
            <Icon className="w-4 h-4 mb-0" style={{ color: '#000' }} />
          </motion.div>
          <span
            className="text-[10px] font-bold"
            style={{ fontFamily: "'Outfit', sans-serif", color: '#000' }}
          >
            {industry.percentage}%
          </span>
        </motion.div>
      </div>

      <motion.div
        className="text-center px-1"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6 + index * 0.12 }}
      >
        <h3 className="text-[10px] font-bold uppercase leading-tight mb-0.5" style={{ fontFamily: "'Outfit', sans-serif", color: '#000' }}>
          {industry.title}
        </h3>
        <p className="text-[8px] leading-tight mb-0.5" style={{ color: '#000', opacity: 0.6 }}>
          {industry.subtitle}
        </p>
        <p className="text-[8px] leading-tight" style={{ color: '#000', opacity: 0.7 }}>
          {industry.description}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function IndustriesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });

  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.9]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  const x1 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const x2 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <div ref={containerRef} style={{ backgroundColor: '#E882B4' }}>
      <section id="industries" className="px-6 py-10 sm:px-12 w-full relative overflow-hidden">
        {/* Parallax blobs */}
        <motion.div className="absolute top-10 left-5 w-32 h-32 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: '#F4845F', y: y1, x: x1 }} />
        <motion.div className="absolute bottom-10 right-10 w-40 h-40 rounded-full opacity-15 blur-3xl" style={{ backgroundColor: '#6BBF7A', y: y2, x: x2 }} />
        <motion.div className="absolute top-1/3 left-1/4 w-24 h-24 rounded-full opacity-10 blur-2xl" style={{ backgroundColor: '#6EB5FF', y: y3, rotate }} />

        <motion.div style={{ opacity, scale }} className="text-center mb-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring" }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-2"
            style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}
          >
            <Sparkles className="w-3 h-3" style={{ color: '#000' }} />
            <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#000' }}>
              Industries We Serve
            </span>
          </motion.div>

          <motion.h1
            className="text-3xl sm:text-4xl font-bold uppercase mb-3"
            style={{ fontFamily: "'Outfit', sans-serif", color: '#000' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            INDUSTRIES
          </motion.h1>

          <p
            className="text-sm max-w-xl mx-auto leading-relaxed"
            style={{ color: '#000', opacity: 0.7 }}
          >
            We build AI solutions tailored to the unique challenges of your industry.
            From concept to deployment, we build the future of your workflow.
          </p>
        </motion.div>

        {/* Circle Cards Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-6 w-full max-w-6xl mx-auto">
          {INDUSTRIES.map((industry, index) => (
            <CircleCard key={industry.title} industry={industry} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-6"
        >
          <p className="text-xs mb-3" style={{ color: '#000', opacity: 0.6 }}>
            Your industry not listed?
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase rounded-full"
            style={{ backgroundColor: '#000', color: '#fff' }}
            whileHover={{ scale: 1.05, boxShadow: "0 6px 30px rgba(0,0,0,0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            Book a Free Meeting
            <ArrowRight className="w-3 h-3" />
          </motion.a>
        </motion.div>
      </section>
    </div>
  );
}
