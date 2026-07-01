import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code2, Layout, Zap, Bot, ArrowRight, Check, Sparkles } from 'lucide-react';

const SOLUTIONS = [
  {
    icon: Code2,
    title: 'AI Websites',
    subtitle: 'Intelligent Web Experiences',
    description: 'Custom-built websites powered by AI that learn from user behavior and optimize conversions.',
    features: ['AI personalization', 'Smart search', 'Real-time analytics'],
    gradient: 'from-orange-400 to-red-500',
    accent: '#F4845F',
    panel: '#F79B7F',
    stats: { projects: '25+', satisfaction: '99%' },
  },
  {
    icon: Layout,
    title: 'SaaS Applications',
    subtitle: 'Scalable Platforms',
    description: 'End-to-end SaaS product development with AI baked into every feature.',
    features: ['Full-stack architecture', 'AI dashboards', 'API-first'],
    gradient: 'from-green-400 to-emerald-500',
    accent: '#6BBF7A',
    panel: '#85CC92',
    stats: { projects: '18+', satisfaction: '98%' },
  },
  {
    icon: Zap,
    title: 'Business Automation',
    subtitle: 'Workflow Intelligence',
    description: 'Eliminate repetitive tasks with intelligent workflow automation.',
    features: ['Process optimization', 'Document processing', 'Custom rules'],
    gradient: 'from-pink-400 to-rose-500',
    accent: '#E882B4',
    panel: '#ED9DC4',
    stats: { projects: '30+', satisfaction: '97%' },
  },
  {
    icon: Bot,
    title: 'AI Chatbots',
    subtitle: 'Conversational AI',
    description: 'Intelligent chatbots that deliver human-like support 24/7 across all channels.',
    features: ['Natural language', '24/7 availability', 'Multi-channel'],
    gradient: 'from-blue-400 to-cyan-500',
    accent: '#6EB5FF',
    panel: '#8DC4FF',
    stats: { projects: '20+', satisfaction: '96%' },
  },
];

function SolutionCard({ solution, index }: { solution: typeof SOLUTIONS[0]; index: number }) {
  const Icon = solution.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: 25, rotateY: -15 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0, rotateY: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.9,
        delay: index * 0.2,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        scale: 1.04,
        rotateX: -5,
        rotateY: 5,
        z: 50,
        transition: { duration: 0.3 },
      }}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000,
        border: "3px solid #000000",
      }}
      className="relative rounded-2xl cursor-pointer group"
    >
      {/* Card content */}
      <div
        className="relative rounded-[14px] p-5 h-full overflow-hidden"
        style={{ backgroundColor: solution.panel }}
      >
        {/* Animated background glow */}
        <motion.div
          className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl"
          style={{ backgroundColor: solution.accent }}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.3, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />

        {/* Content */}
        <div className="relative z-10" style={{ transform: "translateZ(30px)" }}>
          {/* Icon */}
          <motion.div
            className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 relative"
            style={{ backgroundColor: `${solution.accent}30` }}
            initial={{ opacity: 0, rotate: -180, scale: 0 }}
            whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
          >
            <Icon className="w-5 h-5" style={{ color: '#000000' }} />
          </motion.div>

          {/* Title */}
          <motion.h3
            className="text-xl uppercase mb-1"
            style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
          >
            {solution.title}
          </motion.h3>

          {/* Subtitle */}
          <motion.span
            className="text-[10px] font-semibold uppercase tracking-widest mb-2 block"
            style={{ color: '#000000', opacity: 0.5 }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 0.5, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
          >
            {solution.subtitle}
          </motion.span>

          {/* Description */}
          <motion.p
            className="text-xs leading-relaxed mb-3"
            style={{ color: '#000000', opacity: 0.8 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.8 }}
            transition={{ duration: 0.5, delay: 0.6 + index * 0.2 }}
          >
            {solution.description}
          </motion.p>

          {/* Features */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {solution.features.map((feature, i) => (
              <motion.span
                key={feature}
                initial={{ opacity: 0, scale: 0, y: 10 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.7 + i * 0.1,
                  type: "spring",
                  stiffness: 200,
                }}
                className="flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-full"
                style={{ backgroundColor: 'rgba(0,0,0,0.08)', color: '#000000' }}
              >
                <Check className="w-2.5 h-2.5" />
                {feature}
              </motion.span>
            ))}
          </div>

          {/* Stats + CTA */}
          <motion.div
            className="flex items-center justify-between"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 + index * 0.2 }}
          >
            <div className="flex items-center gap-3">
              <div>
                <span
                  className="text-lg font-bold block leading-none"
                  style={{ fontFamily: "'Outfit', sans-serif", color: '#000000' }}
                >
                  {solution.stats.projects}
                </span>
                <span className="text-[8px] uppercase tracking-wider" style={{ color: '#000000', opacity: 0.5 }}>
                  Projects
                </span>
              </div>
              <div className="w-px h-5" style={{ backgroundColor: 'rgba(0,0,0,0.15)' }} />
              <div>
                <span
                  className="text-lg font-bold block leading-none"
                  style={{ fontFamily: "'Outfit', sans-serif", color: '#000000' }}
                >
                  {solution.stats.satisfaction}
                </span>
                <span className="text-[8px] uppercase tracking-wider" style={{ color: '#000000', opacity: 0.5 }}>
                  Satisfaction
                </span>
              </div>
            </div>
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-1 px-3 py-1.5 text-[10px] font-bold uppercase rounded-full"
              style={{ backgroundColor: '#000000', color: '#ffffff' }}
              whileHover={{ scale: 1.1, x: 3 }}
              whileTap={{ scale: 0.95 }}
            >
              Start
              <ArrowRight className="w-3 h-3" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export function SolutionsPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y3 = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 0.85]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  const x1 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const x2 = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <div ref={containerRef} style={{ backgroundColor: '#6EB5FF', minHeight: '100vh' }}>
      <section id="solutions" className="px-6 py-12 sm:px-12 w-full relative overflow-hidden">
        {/* Parallax floating elements */}
        <motion.div
          className="absolute top-10 left-5 w-40 h-40 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: '#F4845F', y: y1, x: x1 }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-52 h-52 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: '#6BBF7A', y: y2, x: x2 }}
        />
        <motion.div
          className="absolute top-1/3 left-1/4 w-32 h-32 rounded-full opacity-15 blur-2xl"
          style={{ backgroundColor: '#E882B4', y: y3, rotate }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-28 h-28 rounded-full opacity-10 blur-2xl"
          style={{ backgroundColor: '#A78BFA', y: y1, x: x2 }}
        />

        {/* Header with scroll animation */}
        <motion.div
          style={{ opacity, scale }}
          className="text-center mb-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring", stiffness: 100 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4" style={{ color: '#000000' }} />
            </motion.div>
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#000000' }}>
              What We Build
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl uppercase mb-4"
            style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            SOLUTIONS
          </motion.h1>

          <motion.p
            className="text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: '#000000', opacity: 0.8 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            We craft intelligent systems that transform how businesses operate.
            From concept to deployment, we build the future of your workflow.
          </motion.p>
        </motion.div>

        {/* 3D Cards Grid with scroll animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full px-0">
          {SOLUTIONS.map((solution, index) => (
            <SolutionCard key={solution.title} solution={solution} index={index} />
          ))}
        </div>

        {/* Bottom CTA with scroll animation */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
          className="text-center mt-10"
        >
          <p className="text-sm mb-4" style={{ color: '#000000', opacity: 0.7 }}>
            Not sure what you need?
          </p>
          <motion.a
            href="#book-call"
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold uppercase rounded-full"
            style={{ backgroundColor: '#000000', color: '#ffffff' }}
            whileHover={{ scale: 1.08, boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            Book a Free Discovery Call
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </motion.a>
        </motion.div>
      </section>
    </div>
  );
}
