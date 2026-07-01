import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  MessageSquare, Search, Lightbulb, Rocket, CheckCircle, Headphones,
  ArrowUpRight
} from 'lucide-react';
import rosieImg from '../assets/team/rosie.png';
import oraiCareImg from '../assets/team/orai_care.jpeg';
import oraiCodersImg from '../assets/team/orai_coders.png';
import aiWebsitesImg from '../assets/team/ai_websites.png';

const STEPS = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Discovery',
    description: 'We sit with your team, understand your workflows, identify bottlenecks, and map opportunities where AI can create real impact.',
    color: '#F4845F',
  },
  {
    icon: Search,
    step: '02',
    title: 'Strategy',
    description: 'We design the optimal solution architecture, selecting the right AI models, tools, and approaches for your specific needs.',
    color: '#6BBF7A',
  },
  {
    icon: Lightbulb,
    step: '03',
    title: 'Design',
    description: 'We create intuitive interfaces and seamless user experiences that make complex AI capabilities feel simple.',
    color: '#E882B4',
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Build',
    description: 'Rapid development with continuous feedback loops. We iterate quickly, test rigorously, and deliver incrementally.',
    color: '#6EB5FF',
  },
  {
    icon: CheckCircle,
    step: '05',
    title: 'Deploy & Scale',
    description: 'We deploy, monitor performance, optimize continuously, and scale as your business grows.',
    color: '#F4845F',
  },
  {
    icon: Headphones,
    step: '06',
    title: 'Support & Maintain',
    description: 'Post-launch support with 24/7 monitoring, regular updates, bug fixes, and ongoing optimization to keep your product running smoothly.',
    color: '#6BBF7A',
  },
];

const PROJECTS = [
  {
    title: 'ROSIE',
    subtitle: 'AI Interview Coach',
    category: 'SaaS Platform',
    description: 'AI-powered interview preparation platform with real-time coaching and feedback.',
    tags: ['React', 'Python', 'OpenAI', 'PostgreSQL'],
    border: '#F4845F',
    image: rosieImg,
  },
  {
    title: 'ORAI CARE',
    subtitle: 'Healthcare Platform',
    category: 'AI App',
    description: 'Smart healthcare platform connecting patients with specialists seamlessly.',
    tags: ['Next.js', 'TensorFlow', 'Node.js', 'MongoDB'],
    border: '#6BBF7A',
    image: oraiCareImg,
  },
  {
    title: 'ORAI CODERS',
    subtitle: 'EdTech Platform',
    category: 'SaaS Platform',
    description: 'Adaptive learning platform that personalizes curriculum for developers.',
    tags: ['React', 'GPT-4', 'Django', 'AWS'],
    border: '#6EB5FF',
    image: oraiCodersImg,
  },
  {
    title: 'AI WEBSITES + CHATBOT/VOICEBOT',
    subtitle: 'Voice/Chat Bot',
    category: 'AI Website',
    description: 'Intelligent websites with integrated voice and chatbot capabilities.',
    tags: ['Vue.js', 'Python', 'Kafka', 'Elasticsearch'],
    border: '#A78BFA',
    image: aiWebsitesImg,
  },
];

function StepItem({ step, index, isLast }: { step: typeof STEPS[0]; index: number; isLast: boolean }) {
  const Icon = step.icon;

  return (
    <motion.div
      className="relative flex gap-6"
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, scale: 0.95 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Timeline line + dot */}
      <div className="flex flex-col items-center">
        <motion.div
          className="w-12 h-12 rounded-full flex items-center justify-center relative z-10"
          style={{ backgroundColor: step.color, border: '3px solid #000' }}
          whileHover={{ scale: 1.15, rotate: 10 }}
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.2 + index * 0.15, type: "spring" }}
        >
          <Icon className="w-5 h-5" style={{ color: '#000' }} />
        </motion.div>
        {!isLast && (
          <motion.div
            className="w-0.5 flex-1 min-h-[40px]"
            style={{ backgroundColor: step.color }}
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 0.4 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 + index * 0.15 }}
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-8 pt-1">
        <div className="flex items-center gap-3 mb-1">
          <span
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: step.color }}
          >
            Step {step.step}
          </span>
        </div>
        <h3
          className="text-lg font-semibold uppercase mb-1.5"
          style={{ fontFamily: "'Outfit', sans-serif", color: '#000' }}
        >
          {step.title}
        </h3>
        <p
          className="text-sm leading-relaxed max-w-lg"
          style={{ color: '#000', opacity: 0.7 }}
        >
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  return (
    <motion.a
      href="#"
      className="group block relative"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{
        y: -5,
        scale: 1.01,
        transition: { duration: 0.3 },
      }}
    >
      <div
        className="rounded-2xl overflow-hidden h-full flex flex-col sm:flex-row"
        style={{
          backgroundColor: '#fff',
          border: `3px solid ${project.border}`,
        }}
      >
        {/* Image - Left */}
        <div className="sm:w-2/5 h-48 sm:h-auto relative overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-left"
          />
        </div>

        {/* Content - Right */}
        <div className="sm:w-3/5 p-5 flex flex-col justify-center">
          <div className="flex items-start justify-between mb-2">
            <div>
              <span
                className="text-[10px] font-semibold uppercase tracking-wider block mb-1"
                style={{ color: project.border }}
              >
                {project.category}
              </span>
              <h3
                className="text-lg font-bold uppercase"
                style={{ fontFamily: "'Outfit', sans-serif", color: '#000' }}
              >
                {project.title}
              </h3>
              <span
                className="text-[11px] font-medium block"
                style={{ color: '#000', opacity: 0.5 }}
              >
                {project.subtitle}
              </span>
            </div>
            <a
              href="#pricing"
              className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${project.border}20` }}
              onClick={(e) => e.stopPropagation()}
            >
              <ArrowUpRight
                className="w-3.5 h-3.5"
                style={{ color: project.border }}
              />
            </a>
          </div>

          <p
            className="text-xs leading-relaxed mb-3"
            style={{ color: '#000', opacity: 0.6 }}
          >
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[9px] font-medium rounded"
                style={{ color: '#000', backgroundColor: `${project.border}15` }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.a>
  );
}

export function ProcessWorkPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.92, 1, 1, 0.92]);
  const x1 = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const x2 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);

  return (
    <div ref={containerRef} style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <section id="process" className="px-6 py-16 sm:px-12 w-full relative overflow-hidden">
        {/* Parallax decorative elements */}
        <motion.div
          className="absolute top-20 right-10 w-32 h-32 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: '#F4845F', y: y1, x: x1 }}
        />
        <motion.div
          className="absolute bottom-40 left-10 w-40 h-40 rounded-full opacity-8 blur-3xl"
          style={{ backgroundColor: '#6EB5FF', y: y2, x: x2 }}
        />
        <motion.div
          className="absolute top-1/2 right-1/4 w-24 h-24 rounded-full opacity-6 blur-2xl"
          style={{ backgroundColor: '#E882B4', y: y3, rotate }}
        />

        <motion.div className="max-w-7xl mx-auto" style={{ opacity, scale }}>
          {/* ===== 2 COLUMN LAYOUT ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* LEFT COLUMN - PROCESS */}
            <div>
              <motion.div
                className="mb-8"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <span
                  className="text-[11px] font-semibold uppercase tracking-widest block mb-3"
                  style={{ color: '#F4845F' }}
                >
                  How We Work
                </span>
                <motion.h2
                  className="text-3xl sm:text-4xl font-bold uppercase mb-4"
                  style={{ fontFamily: "'Outfit', sans-serif", color: '#000' }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  OUR PROCESS
                </motion.h2>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: '#000', opacity: 0.6 }}
                >
                  A proven methodology that transforms ideas into intelligent systems.
                </p>
              </motion.div>

              {/* Timeline */}
              <div>
                {STEPS.map((step, index) => (
                  <StepItem
                    key={step.step}
                    step={step}
                    index={index}
                    isLast={index === STEPS.length - 1}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN - WORK */}
            <div>
              <motion.div
                className="mb-8"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <span
                  className="text-[11px] font-semibold uppercase tracking-widest block mb-3"
                  style={{ color: '#6BBF7A' }}
                >
                  Portfolio
                </span>
                <motion.h2
                  className="text-3xl sm:text-4xl font-bold uppercase mb-4"
                  style={{ fontFamily: "'Outfit', sans-serif", color: '#000' }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  OUR PRODUCTS
                </motion.h2>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: '#000', opacity: 0.6 }}
                >
                  A selection of solutions we've built for businesses across industries.
                </p>
              </motion.div>

              {/* Projects Grid */}
              <div className="flex flex-col gap-4">
                {PROJECTS.map((project, index) => (
                    <ProjectCard
                      key={project.title}
                      project={project}
                      index={index}
                    />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
