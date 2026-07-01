import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Target, Lightbulb, Users, Zap, Shield, Clock,
  TrendingUp, Heart, ArrowRight, Rocket
} from 'lucide-react';

const REASONS = [
  {
    icon: Zap,
    title: 'AI-Native Approach',
    description: "AI isn't an add-on for us — it's the foundation. We architect every solution with intelligence at the core.",
    gradient: 'from-orange-400 to-red-500',
    accent: '#F4845F',
    panel: '#F79B7F',
  },
  {
    icon: Shield,
    title: 'Production-Ready',
    description: "We don't just build prototypes. Every system we deliver is battle-tested, secure, and built to scale.",
    gradient: 'from-green-400 to-emerald-500',
    accent: '#6BBF7A',
    panel: '#85CC92',
  },
  {
    icon: Users,
    title: 'Dedicated Team',
    description: "You get a dedicated team, not just a developer. Strategy, design, engineering, and support — all included.",
    gradient: 'from-pink-400 to-rose-500',
    accent: '#E882B4',
    panel: '#ED9DC4',
  },
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: "We move fast without breaking things. Agile methodology, weekly demos, and incremental delivery.",
    gradient: 'from-blue-400 to-cyan-500',
    accent: '#6EB5FF',
    panel: '#8DC4FF',
  },
  {
    icon: TrendingUp,
    title: 'Measurable ROI',
    description: "Every project comes with clear KPIs. We track, measure, and optimize for real business impact.",
    gradient: 'from-orange-400 to-red-500',
    accent: '#F4845F',
    panel: '#F79B7F',
  },
  {
    icon: Heart,
    title: 'Long-Term Partnership',
    description: "We don't disappear after launch. Ongoing support, optimization, and scaling as your business grows.",
    gradient: 'from-green-400 to-emerald-500',
    accent: '#6BBF7A',
    panel: '#85CC92',
  },
];

const VALUES = [
  { icon: Target, title: 'Results First', description: 'Every line of code we write is measured against business impact.' },
  { icon: Lightbulb, title: 'AI-Native Thinking', description: "AI isn't an add-on — it's the foundation of everything we build." },
  { icon: Users, title: 'Partnership', description: "We don't just deliver projects. We become an extension of your team." },
];

const STATS = [
  { number: '50+', label: 'Projects' },
  { number: '98%', label: 'Retention' },
  { number: '3x', label: 'Avg ROI' },
  { number: '24/7', label: 'Support' },
];

function ReasonCard({ reason, index }: { reason: typeof REASONS[0]; index: number }) {
  const Icon = reason.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.8, rotateX: 20 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.04, y: -8, transition: { duration: 0.3 } }}
      style={{ border: "3px solid #000000" }}
      className="rounded-2xl cursor-pointer group overflow-hidden"
    >
      <div className="relative p-5 h-full overflow-hidden" style={{ backgroundColor: reason.panel }}>
        {/* Animated glow */}
        <motion.div
          className="absolute -top-16 -right-16 w-32 h-32 rounded-full blur-3xl"
          style={{ backgroundColor: reason.accent }}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.3, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        />

        <div className="relative z-10">
          <motion.div
            className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
            style={{ backgroundColor: `${reason.accent}30` }}
            initial={{ opacity: 0, rotate: -180 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.6, delay: 0.3 + index * 0.12 }}
          >
            <Icon className="w-5 h-5" style={{ color: '#000000' }} />
          </motion.div>

          <h3
            className="text-base uppercase mb-1.5"
            style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
          >
            {reason.title}
          </h3>

          <p
            className="text-xs leading-relaxed"
            style={{ color: '#000000', opacity: 0.8 }}
          >
            {reason.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function AboutWhyOraiPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y3 = useTransform(scrollYProgress, [0, 1], [180, -180]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.9]);
  const x1 = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const x2 = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <div ref={containerRef} style={{ backgroundColor: '#6BBF7A', minHeight: '100vh' }}>
      <section id="about" className="px-6 py-12 sm:px-12 w-full relative overflow-hidden">
        {/* Parallax blobs */}
        <motion.div className="absolute top-10 left-5 w-40 h-40 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: '#F4845F', y: y1, x: x1 }} />
        <motion.div className="absolute bottom-20 right-10 w-48 h-48 rounded-full opacity-15 blur-3xl" style={{ backgroundColor: '#6EB5FF', y: y2, x: x2 }} />
        <motion.div className="absolute top-1/3 right-1/4 w-28 h-28 rounded-full opacity-10 blur-2xl" style={{ backgroundColor: '#E882B4', y: y3 }} />
        <motion.div className="absolute bottom-1/4 left-1/3 w-32 h-32 rounded-full opacity-15 blur-2xl" style={{ backgroundColor: '#A78BFA', y: y1, x: x2 }} />

        {/* ===== HEADER ===== */}
        <motion.div style={{ opacity, scale }} className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring", stiffness: 100 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}
          >
            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
              <Rocket className="w-4 h-4" style={{ color: '#000000' }} />
            </motion.div>
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#000000' }}>
              About ORAI
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl uppercase mb-4"
            style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
            initial={{ opacity: 0, y: 40, scale: 0.85 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            ABOUT ORAI
          </motion.h1>

          <p
            className="text-base max-w-2xl mx-auto leading-relaxed"
            style={{ color: '#000000', opacity: 0.8 }}
          >
            We build the AI that builds your business. A team of engineers, designers, and strategists
            who believe every business deserves access to intelligent technology.
          </p>
        </motion.div>

        {/* ===== STATS ROW ===== */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="rounded-xl p-4 text-center"
              style={{ backgroundColor: 'rgba(0,0,0,0.1)', border: "2px solid rgba(0,0,0,0.15)" }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(0,0,0,0.15)' }}
            >
              <span
                className="text-2xl block mb-1"
                style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
              >
                {stat.number}
              </span>
              <span className="text-[10px] uppercase tracking-wider" style={{ color: '#000000', opacity: 0.6 }}>
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* ===== VALUES ===== */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {VALUES.map((value, i) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                className="rounded-2xl p-5 text-center"
                style={{ backgroundColor: 'rgba(0,0,0,0.08)', border: "2px solid rgba(0,0,0,0.12)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
                whileHover={{ scale: 1.03, y: -5 }}
              >
                <motion.div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}
                  initial={{ opacity: 0, rotate: -90 }}
                  whileInView={{ opacity: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
                >
                  <Icon className="w-5 h-5" style={{ color: '#000000' }} />
                </motion.div>
                <h3
                  className="text-sm uppercase mb-1"
                  style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
                >
                  {value.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: '#000000', opacity: 0.8 }}>
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ===== STORY + CARDS ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h2
              className="text-2xl uppercase mb-4"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
            >
              FROM IDEA TO INTELLIGENCE
            </h2>
            <div className="space-y-3 text-sm leading-relaxed" style={{ color: '#000000', opacity: 0.8 }}>
              <p>
                We started ORAI with a simple observation: businesses know they need AI, but most
                don't know where to start. The gap between potential and implementation is where
                value dies.
              </p>
              <p>
                Our team bridges that gap. We speak both business and engineering fluently,
                translating complex requirements into elegant technical solutions.
              </p>
              <p>
                From startups to enterprises, we've helped organizations unlock the power of
                AI — not as a buzzword, but as a real competitive advantage.
              </p>
            </div>
          </motion.div>

          {/* Right: Why ORAI Cards */}
          <div className="grid grid-cols-2 gap-3">
            {REASONS.slice(0, 4).map((reason, index) => (
              <ReasonCard key={reason.title} reason={reason} index={index} />
            ))}
          </div>
        </div>

        {/* ===== BOTTOM CTA ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
          className="text-center"
        >
          <motion.a
            href="#book-call"
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold uppercase rounded-full"
            style={{ backgroundColor: '#000000', color: '#ffffff' }}
            whileHover={{ scale: 1.08, boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Build Together
            <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </motion.a>
        </motion.div>
      </section>
    </div>
  );
}
