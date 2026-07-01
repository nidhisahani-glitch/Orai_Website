import { ChevronDown, ArrowRight } from 'lucide-react';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    category: 'Getting Started',
    color: '#F4845F',
    question: 'What types of businesses do you work with, and how do I know if AI is right for my company?',
    answer: 'We work with startups, SMBs, and enterprises across industries — from fintech and healthcare to e-commerce, logistics, real estate, and education. If you have repetitive processes, large volumes of data, customer interactions that could be personalized, or decisions that could be data-driven — AI can help. During our free discovery call, we analyze your business model and identify high-impact AI opportunities. Many clients are surprised to find that departments they thought were "too manual" can be partially or fully automated.',
  },
  {
    category: 'Getting Started',
    color: '#F4845F',
    question: 'How do I get started with ORAI, and what does the onboarding process look like?',
    answer: 'Simply book a free discovery call with our team. We will discuss your business challenges, goals, and how AI can help. After the call, we provide a detailed custom proposal with timeline, scope, and transparent pricing. No commitment required — just a conversation about what is possible. Once you decide to move forward, our onboarding includes: (1) Deep-dive discovery workshop with your stakeholders, (2) Technical audit of your existing systems, (3) Solution design document with wireframes, (4) Project roadmap with milestones and checkpoints.',
  },
  {
    category: 'Services & Solutions',
    color: '#6EB5FF',
    question: 'What AI solutions do you offer?',
    answer: 'We offer 4 core products: ROSIE — an AI-powered interview preparation platform with real-time coaching; ORAI CARE — a healthcare platform connecting patients with specialists seamlessly; ORAI CODERS — an adaptive EdTech platform that personalizes curriculum for developers; and AI WEBSITES + CHATBOT/VOICEBOT — intelligent websites with integrated voice and chatbot capabilities. Each product can be purchased as a complete free product (one-time) or on a monthly subscription basis.',
  },
  {
    category: 'Services & Solutions',
    color: '#6EB5FF',
    question: 'What industries do you specialize in?',
    answer: 'We specialize in 7 key industries: Fintech — building secure payment platforms and trading systems; Healthcare — HIPAA-compliant patient management and telemedicine; E-Commerce — AI-powered recommendation engines and inventory management; Real Estate — property platforms with virtual tours; Education — adaptive learning systems; Logistics — supply chain optimization; and Hospitality — smart booking and guest management systems.',
  },
  {
    category: 'Process & Timeline',
    color: '#6BBF7A',
    question: 'What is your development process?',
    answer: 'We follow a structured 6-phase process: (1) Discovery — we sit with your team, understand workflows, identify bottlenecks, and map AI opportunities; (2) Strategy — we design the optimal solution architecture, selecting the right AI models and tools; (3) Design — we create intuitive interfaces and seamless user experiences; (4) Build — rapid development with continuous feedback loops and agile sprints; (5) Deploy & Scale — we deploy, monitor performance, optimize continuously, and scale as your business grows; (6) Support & Maintain — post-launch support with 24/7 monitoring, regular updates, and ongoing optimization.',
  },
  {
    category: 'Process & Timeline',
    color: '#6BBF7A',
    question: 'How long does a typical project take?',
    answer: 'It depends on scope and complexity. A focused automation project might take 4-6 weeks, while a full SaaS platform could take 3-6 months. Key factors affecting timeline include: number of integrations, data complexity, UI/UX requirements, and testing scope. We break every project into phases with clear milestones, so you see progress from week one. Our agile approach means we deliver working increments every 2 weeks, allowing you to provide feedback early and often.',
  },
  {
    category: 'Pricing & Payment',
    color: '#E882B4',
    question: 'What is your pricing model?',
    answer: 'We offer two flexible pricing options for each product: Complete Free Product (one-time payment, lifetime ownership) and Monthly Subscription (pay monthly, continuous updates). Our current pricing: ROSIE — $211 (complete) or $85/month; ORAI CARE — $317 (complete) or $106/month; ORAI CODERS — $211 (complete) or $106/month; AI WEBSITES + CHATBOT/VOICEBOT — $106 with chatbot or $85 without chatbot (complete), or $53/month. All payments are processed securely through Razorpay.',
  },
  {
    category: 'Pricing & Payment',
    color: '#E882B4',
    question: 'Do you offer payment plans?',
    answer: 'Yes. We offer milestone-based payments: 30% upfront, 40% at mid-project, and 30% at launch. For monthly subscriptions, you can cancel anytime. We also offer custom payment schedules for larger projects. All transactions are processed through Razorpay with instant receipt delivery to your email.',
  },
  {
    category: 'Support & Maintenance',
    color: '#FEF08A',
    question: 'Do you provide ongoing support after launch?',
    answer: 'Absolutely. Our Support & Maintain phase includes post-launch support with 24/7 monitoring, regular updates, bug fixes, and ongoing optimization to keep your product running smoothly. We provide critical bug fixes within 4 hours, security patches within 24 hours, and monthly performance optimization. Most clients stay on a monthly retainer for continuous improvement.',
  },
  {
    category: 'Support & Maintenance',
    color: '#FEF08A',
    question: 'Can I scale the solution later?',
    answer: 'Absolutely. We build scalable solutions from day one using cloud-native architecture, microservices, and auto-scaling infrastructure. As your business grows, we can: add new features and modules, handle increased traffic and data volume, integrate additional tools and APIs, and expand to new platforms (mobile, desktop, IoT). Our architecture is designed to grow with you.',
  },
];

function FaqItem({ faq }: { faq: typeof FAQS[0] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative flex gap-6"
    >
      {/* Timeline dot + line */}
      <div className="flex flex-col items-center">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center relative z-10 flex-shrink-0 cursor-pointer"
          style={{ backgroundColor: faq.color, border: '3px solid #000' }}
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
            <ChevronDown className="w-4 h-4" style={{ color: '#000' }} />
          </div>
        </div>
        <div
          className="w-0.5 flex-1 min-h-[20px]"
          style={{ backgroundColor: faq.color, opacity: 0.4 }}
        />
      </div>

      {/* Content */}
      <div className="pb-6 pt-1 flex-1">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full text-left"
        >
          <h3
            className="text-base font-semibold uppercase mb-1.5 transition-colors"
            style={{ fontFamily: "'Outfit', sans-serif", color: isOpen ? faq.color : '#000' }}
          >
            {faq.question}
          </h3>
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <p
                className="text-sm leading-relaxed"
                style={{ color: '#000', opacity: 0.7 }}
              >
                {faq.answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function FaqPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <section id="faq" className="px-6 py-16 sm:px-12 w-full relative overflow-hidden">
        {/* Decorative elements - static */}
        <div
          className="absolute top-20 right-10 w-32 h-32 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: '#F4845F' }}
        />
        <div
          className="absolute bottom-40 left-10 w-40 h-40 rounded-full opacity-8 blur-3xl"
          style={{ backgroundColor: '#6EB5FF' }}
        />
        <div
          className="absolute top-1/2 right-1/4 w-24 h-24 rounded-full opacity-6 blur-2xl"
          style={{ backgroundColor: '#E882B4' }}
        />

        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div
            className="mb-12"
          >
            <span
              className="text-[11px] font-semibold uppercase tracking-widest block mb-3"
              style={{ color: '#F4845F' }}
            >
              Help Center
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold uppercase mb-4"
              style={{ fontFamily: "'Outfit', sans-serif", color: '#000' }}
            >
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p
              className="text-sm leading-relaxed"
              style={{ color: '#000', opacity: 0.6 }}
            >
              Everything you need to know about working with ORAI. Can't find what you're looking for? Contact us directly.
            </p>
          </div>

          {/* FAQ List - Full Width */}
          <div className="space-y-2">
            {FAQS.map((faq) => (
              <FaqItem key={faq.question} faq={faq} />
            ))}
          </div>

          {/* CTA */}
          <div
            className="mt-12 text-center py-10"
          >
            <p className="text-sm mb-3" style={{ color: '#000', opacity: 0.5 }}>
              Still have questions?
            </p>
            <h3
              className="text-xl font-bold uppercase mb-2"
              style={{ fontFamily: "'Outfit', sans-serif", color: '#000' }}
            >
              LET'S TALK ABOUT YOUR PROJECT
            </h3>
            <p
              className="text-xs mb-6 leading-relaxed max-w-md mx-auto"
              style={{ color: '#000', opacity: 0.5 }}
            >
              Book a free discovery call. No pitch, just a conversation about how AI can solve your business problems.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold uppercase rounded-full transition-all hover:scale-105"
              style={{ backgroundColor: '#000', color: '#fff', fontFamily: "'Outfit', sans-serif" }}
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
