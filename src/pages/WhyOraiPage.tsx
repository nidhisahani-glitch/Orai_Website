import { Zap, Shield, Users, Clock, TrendingUp, Heart } from 'lucide-react';

const REASONS = [
  {
    icon: Zap,
    title: 'AI-Native Approach',
    description: "AI isn't an add-on for us — it's the foundation. We architect every solution with intelligence at the core.",
    bg: '#F4845F',
    panel: '#F79B7F',
  },
  {
    icon: Shield,
    title: 'Production-Ready',
    description: "We don't just build prototypes. Every system we deliver is battle-tested, secure, and built to scale.",
    bg: '#6BBF7A',
    panel: '#85CC92',
  },
  {
    icon: Users,
    title: 'Dedicated Team',
    description: "You get a dedicated team, not just a developer. Strategy, design, engineering, and support — all included.",
    bg: '#E882B4',
    panel: '#ED9DC4',
  },
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: "We move fast without breaking things. Agile methodology, weekly demos, and incremental delivery.",
    bg: '#6EB5FF',
    panel: '#8DC4FF',
  },
  {
    icon: TrendingUp,
    title: 'Measurable ROI',
    description: "Every project comes with clear KPIs. We track, measure, and optimize for real business impact.",
    bg: '#F4845F',
    panel: '#F79B7F',
  },
  {
    icon: Heart,
    title: 'Long-Term Partnership',
    description: "We don't disappear after launch. Ongoing support, optimization, and scaling as your business grows.",
    bg: '#6BBF7A',
    panel: '#85CC92',
  },
];

export function WhyOraiPage() {
  return (
    <div style={{ backgroundColor: '#6BBF7A', minHeight: '100vh' }}>
      <section id="why-orai" className="px-6 py-20 sm:px-12 w-full">
        <h1
          className="text-4xl sm:text-5xl uppercase mb-6 text-center"
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
        >
          WHY ORAI
        </h1>
        <p className="text-sm mb-12 leading-relaxed text-center" style={{ color: '#000000', opacity: 0.8 }}>
          What makes us different from every other AI company out there.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="rounded-2xl p-8 hover:scale-[1.02] transition-transform"
                style={{ backgroundColor: reason.panel }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}
                >
                  <Icon className="w-6 h-6" style={{ color: '#000000' }} />
                </div>
                <h3
                  className="text-2xl uppercase mb-3"
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
                >
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#000000', opacity: 0.8 }}>
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
