import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { X, Linkedin, Github, ArrowRight } from 'lucide-react';
import img1 from '../assets/team/IMG_1.jpg';
import img2 from '../assets/team/IMG_2.jpeg';
import img3 from '../assets/team/IMG_3.jpeg';
import img4 from '../assets/team/IMG_4.jpeg';

const TEAM = [
  {
    name: 'Pratham',
    role: 'Planning & Executive',
    description: 'Strategic leader driving ORAI\'s vision and business operations forward.',
    image: img1,
    bio: 'Visionary leader with 8+ years in AI/ML. Driving ORAI\'s technical strategy and business growth.',
    skills: ['AI Architecture', 'System Design', 'Leadership', 'Machine Learning'],
    techStack: ['Python', 'TensorFlow', 'React', 'Node.js', 'AWS'],
    linkedin: '#',
    github: '#',
    color: '#F4845F',
  },
  {
    name: 'Nidhi Sahani',
    role: 'Founder Architect',
    description: 'Building the core architecture and technical foundation of ORAI solutions.',
    image: img2,
    bio: 'Expert in building scalable SaaS platforms and AI-powered applications with modern tech stacks.',
    skills: ['Full Stack', 'React', 'Node.js', 'API Design', 'PostgreSQL'],
    techStack: ['React', 'TypeScript', 'Python', 'PostgreSQL', 'Docker'],
    linkedin: '#',
    github: '#',
    color: '#FFD700',
  },
  {
    name: 'Aanchal',
    role: 'Communicationist',
    description: 'Connecting teams and clients through seamless communication and collaboration.',
    image: img3,
    bio: 'Focused on NLP, computer vision, and MLOps. Creates production-ready AI systems.',
    skills: ['Deep Learning', 'NLP', 'Computer Vision', 'MLOps'],
    techStack: ['PyTorch', 'Hugging Face', 'FastAPI', 'MLflow', 'GCP'],
    linkedin: '#',
    github: '#',
    color: '#6BBF7A',
  },
  {
    name: 'Shalini',
    role: 'Product Designer',
    description: 'Crafting intuitive, beautiful user experiences that make technology feel human.',
    image: img4,
    bio: 'UX/UI craftsperson who bridges complex AI capabilities with intuitive, beautiful design.',
    skills: ['UI/UX Design', 'Figma', 'Prototyping', 'Design Systems'],
    techStack: ['Figma', 'Framer', 'Adobe XD', 'CSS', 'Storybook'],
    linkedin: '#',
    github: '#',
    color: '#E882B4',
  },
];

function ProfileModal({ member, onClose }: { member: typeof TEAM[0]; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <motion.div
        className="relative w-full max-w-md rounded-3xl p-8 overflow-y-auto max-h-[85vh]"
        style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(30px)',
          border: `2px solid ${member.color}40`,
          boxShadow: `0 0 60px ${member.color}20`,
        }}
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
          <X className="w-4 h-4" style={{ color: '#fff' }} />
        </button>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${member.color}, transparent)` }} />
        <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden" style={{ border: `3px solid ${member.color}`, boxShadow: `0 0 30px ${member.color}40` }}>
          <img src={member.image} alt={member.name} className="w-full h-full object-cover" loading="lazy" />
        </div>
        <h3 className="text-xl font-bold text-center mb-1" style={{ fontFamily: "'Outfit', sans-serif", color: '#fff' }}>
          {member.name}
        </h3>
        <p className="text-sm text-center mb-4 uppercase tracking-wider" style={{ color: member.color }}>
          {member.role}
        </p>
        <div className="mb-5">
          <h4 className="text-xs font-bold uppercase mb-2" style={{ color: member.color }}>About</h4>
          <p className="text-sm leading-relaxed" style={{ color: '#fff', opacity: 0.7 }}>{member.bio}</p>
        </div>
        <div className="mb-5">
          <h4 className="text-xs font-bold uppercase mb-2" style={{ color: member.color }}>Skills</h4>
          <div className="flex flex-wrap gap-1.5">
            {member.skills.map((skill) => (
              <span key={skill} className="px-2.5 py-1 text-[11px] rounded-full" style={{ backgroundColor: `${member.color}20`, color: member.color, border: `1px solid ${member.color}40` }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="mb-5">
          <h4 className="text-xs font-bold uppercase mb-2" style={{ color: member.color }}>Tech Stack</h4>
          <div className="flex flex-wrap gap-1.5">
            {member.techStack.map((tech) => (
              <span key={tech} className="px-2.5 py-1 text-[11px] rounded-lg" style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: '#fff' }}>
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="flex justify-center gap-3">
          <a href={member.linkedin} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: `${member.color}20`, border: `1px solid ${member.color}40` }}>
            <Linkedin className="w-4 h-4" style={{ color: member.color }} />
          </a>
          <a href={member.github} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: `${member.color}20`, border: `1px solid ${member.color}40` }}>
            <Github className="w-4 h-4" style={{ color: member.color }} />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function TeamCard({ member, index }: { member: typeof TEAM[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const size = 'h-44 sm:h-52';

  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center cursor-pointer flex-1"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
    >
      <div
        className={`${size} w-full rounded-xl overflow-hidden relative mb-3`}
        style={{
          border: '3px solid #ffffff',
        }}
      >
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full"
          style={{
            objectFit: 'cover',
            objectPosition: index === 1 ? 'center 30%' : index === 3 ? 'center 15%' : 'center top',
            transform: 'scale(0.85)',
          }}
          loading="lazy"
        />
      </div>

      <div
        className="text-center max-w-[190px]"
      >
        <h3 className="text-base sm:text-lg font-bold mb-1" style={{ fontFamily: "'Outfit', sans-serif", color: '#fff' }}>
          {member.name}
        </h3>
        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: member.color }}>
          {member.role}
        </p>
        <p className="text-[9px] sm:text-[10px] leading-relaxed" style={{ color: '#fff', opacity: 0.5 }}>
          {member.description}
        </p>
      </div>
    </motion.div>
  );
}

export function TeamPage() {
  const [selectedMember, setSelectedMember] = useState<typeof TEAM[0] | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });

  const blob1Y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const blob3Y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <div ref={containerRef} style={{ background: 'linear-gradient(180deg, #0a1628 0%, #1a1040 50%, #0a1628 100%)', minHeight: '60vh', overflow: 'hidden' }}>
      {/* 3D Parallax Blobs */}
      <motion.div className="absolute top-10 left-[5%] w-60 h-60 rounded-full opacity-20 blur-[80px]" style={{ backgroundColor: '#6EB5FF', y: blob1Y }} />
      <motion.div className="absolute top-1/3 right-[8%] w-72 h-72 rounded-full opacity-15 blur-[90px]" style={{ backgroundColor: '#FFD700', y: blob2Y }} />
      <motion.div className="absolute bottom-10 left-[20%] w-56 h-56 rounded-full opacity-10 blur-[70px]" style={{ backgroundColor: '#E882B4', y: blob3Y }} />

      <section className="px-6 py-8 sm:px-12 relative z-10">
        <motion.div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2
              className="text-2xl sm:text-3xl font-bold uppercase mb-3"
              style={{ fontFamily: "'Outfit', sans-serif", color: '#fff', textShadow: '0 0 30px rgba(110,181,255,0.3)' }}
            >
              Meet the Minds Behind ORAI
            </motion.h2>
          </motion.div>

          {/* Team Cards */}
          <div className="flex items-start gap-6 px-4" style={{ perspective: 1000 }}>
            {TEAM.map((member, index) => (
              <TeamCard key={member.name} member={member} index={index} />
            ))}
          </div>

          {/* CTA */}
          <motion.div
            className="text-center mt-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs mb-1" style={{ color: '#fff', opacity: 0.6 }}>
              Different minds. One mission.
            </p>
            <h3
              className="text-base font-bold uppercase mb-3"
              style={{ fontFamily: "'Outfit', sans-serif", color: '#fff' }}
            >
              Building the future with AI.
            </h3>
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase rounded-full"
              style={{ backgroundColor: '#FFD700', color: '#000' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Work With ORAI
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* Profile Modal */}
      <AnimatePresence>
        {selectedMember && <ProfileModal member={selectedMember} onClose={() => setSelectedMember(null)} />}
      </AnimatePresence>
    </div>
  );
}