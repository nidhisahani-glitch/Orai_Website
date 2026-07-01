import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Rahul Verma',
    role: 'CTO, ROSIE',
    content: 'ORAI transformed our data processing. The AI dashboard processes millions of transactions in real-time.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=11',
    panel: '#F79B7F',
  },
  {
    name: 'Dr. Amitesh Kumar',
    role: 'Director, ORAI CARE',
    content: 'Patient matching system reduced booking time by 40%. Patient satisfaction at all-time high.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=12',
    panel: '#85CC92',
  },
  {
    name: 'Priya Sharma',
    role: 'Ops Head, NEXBOM',
    content: 'Automated entire supply chain, saving 70% manual effort. ROI visible in first quarter.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=5',
    panel: '#ED9DC4',
  },
  {
    name: 'Vikram Singh',
    role: 'Founder, ORAI CODERS',
    content: 'Built an intelligent learning companion. Student engagement up 60%, serving 50K+ students.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=14',
    panel: '#8DC4FF',
  },
  {
    name: 'Ananya Reddy',
    role: 'VP Engineering',
    content: 'AI pricing engine increased revenue 25% while reducing stockouts by 80%. Rare tech+business understanding.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=9',
    panel: '#F79B7F',
  },
  {
    name: 'Rohit Gupta',
    role: 'CHRO, Enterprise',
    content: 'HR team was spending 60% on repetitive tasks. ORAI automated everything. Now they focus on what matters.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=15',
    panel: '#85CC92',
  },
  {
    name: 'Neha Joshi',
    role: 'CEO, TechStart',
    content: 'ORAI delivered our MVP in 6 weeks. The AI features they built gave us a competitive edge from day one.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=16',
    panel: '#ED9DC4',
  },
  {
    name: 'Karthik Nair',
    role: 'CTO, DataFlow',
    content: 'The machine learning pipeline ORAI built processes 10M+ records daily. Game-changing for our analytics.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=13',
    panel: '#8DC4FF',
  },
];

function TestimonialCard({ testimonial, index }: { testimonial: typeof TESTIMONIALS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateY: index % 2 === 0 ? -20 : 20, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{
        y: -8,
        scale: 1.03,
        rotateY: index % 2 === 0 ? 5 : -5,
        transition: { duration: 0.3 },
      }}
      style={{
        transformStyle: "preserve-3d",
        perspective: 800,
        border: "3px solid #000",
        backgroundColor: testimonial.panel,
      }}
      className="rounded-2xl p-3 flex flex-col cursor-pointer"
    >
      {/* Quote icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0, rotate: -90 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.5, delay: 0.3 + index * 0.1, type: "spring" }}
      >
        <Quote className="w-4 h-4 mb-1.5" style={{ color: '#000', opacity: 0.3 }} />
      </motion.div>

      {/* Content */}
      <p
        className="text-[10px] leading-relaxed mb-2 flex-grow"
        style={{ color: '#000', opacity: 0.75 }}
      >
        "{testimonial.content}"
      </p>

      {/* Stars */}
      <div className="flex items-center gap-0.5 mb-2">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
          >
            <Star className="w-2.5 h-2.5 fill-current" style={{ color: '#000' }} />
          </motion.div>
        ))}
      </div>

      {/* Profile */}
      <div className="flex items-center gap-2">
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 + index * 0.1, type: "spring" }}
        >
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-7 h-7 rounded-full object-cover"
            style={{ border: "2px solid #000" }}
          />
        </motion.div>
        <div>
          <p
            className="text-[10px] font-bold uppercase"
            style={{ fontFamily: "'Outfit', sans-serif", color: '#000' }}
          >
            {testimonial.name}
          </p>
          <p className="text-[8px]" style={{ color: '#000', opacity: 0.5 }}>
            {testimonial.role}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function TestimonialsPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y3 = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.93, 1, 1, 0.93]);
  const x1 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const x2 = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <div ref={containerRef} style={{ backgroundColor: '#6EB5FF' }}>
      <section id="testimonials" className="px-6 py-12 sm:px-12 w-full relative overflow-hidden">
        {/* Parallax blobs */}
        <motion.div className="absolute top-5 left-5 w-20 h-20 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: '#F4845F', y: y1, x: x1 }} />
        <motion.div className="absolute bottom-5 right-10 w-28 h-28 rounded-full opacity-8 blur-3xl" style={{ backgroundColor: '#6BBF7A', y: y2, x: x2 }} />
        <motion.div className="absolute top-1/2 right-1/3 w-16 h-16 rounded-full opacity-6 blur-2xl" style={{ backgroundColor: '#E882B4', y: y3 }} />
        <motion.div className="absolute bottom-1/4 left-1/4 w-18 h-18 rounded-full opacity-8 blur-2xl" style={{ backgroundColor: '#A78BFA', y: y1, x: x2 }} />

        <motion.div className="max-w-6xl mx-auto" style={{ opacity, scale }}>
          {/* Header */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span
              className="text-[11px] font-semibold uppercase tracking-widest block mb-2"
              style={{ color: '#000', opacity: 0.5 }}
            >
              Client Stories
            </span>
            <motion.h2
              className="text-3xl sm:text-4xl font-bold uppercase mb-3"
              style={{ fontFamily: "'Outfit', sans-serif", color: '#000' }}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              TESTIMONIALS
            </motion.h2>
            <p
              className="text-sm max-w-md mx-auto"
              style={{ color: '#000', opacity: 0.7 }}
            >
              What our clients say about working with us.
            </p>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {TESTIMONIALS.map((testimonial, index) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
