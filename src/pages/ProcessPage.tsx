import { MessageSquare, Search, Lightbulb, Rocket, CheckCircle } from 'lucide-react';

const STEPS = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Discovery',
    description: 'We sit with your team, understand your workflows, identify bottlenecks, and map opportunities where AI can create real impact.',
    bg: '#F4845F',
    panel: '#F79B7F',
  },
  {
    icon: Search,
    step: '02',
    title: 'Strategy',
    description: 'We design the optimal solution architecture, selecting the right AI models, tools, and approaches for your specific needs.',
    bg: '#6BBF7A',
    panel: '#85CC92',
  },
  {
    icon: Lightbulb,
    step: '03',
    title: 'Design',
    description: 'We create intuitive interfaces and seamless user experiences that make complex AI capabilities feel simple.',
    bg: '#E882B4',
    panel: '#ED9DC4',
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Build',
    description: 'Rapid development with continuous feedback loops. We iterate quickly, test rigorously, and deliver incrementally.',
    bg: '#6EB5FF',
    panel: '#8DC4FF',
  },
  {
    icon: CheckCircle,
    step: '05',
    title: 'Deploy & Scale',
    description: 'We deploy, monitor performance, optimize continuously, and scale as your business grows.',
    bg: '#F4845F',
    panel: '#F79B7F',
  },
];

export function ProcessPage() {
  return (
    <div style={{ backgroundColor: '#6BBF7A', minHeight: '100vh' }}>
      <section id="process" className="px-6 py-20 sm:px-12 w-full">
        <h1
          className="text-4xl sm:text-5xl uppercase mb-6 text-center"
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
        >
          OUR PROCESS
        </h1>
        <p className="text-sm mb-12 leading-relaxed text-center" style={{ color: '#000000', opacity: 0.8 }}>
          A proven methodology that transforms ideas into intelligent systems.
        </p>

        <div className="space-y-8">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className="rounded-2xl p-8 flex flex-col md:flex-row items-start gap-6"
                style={{ backgroundColor: step.panel }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="text-5xl"
                    style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000', opacity: 0.3 }}
                  >
                    {step.step}
                  </span>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}
                  >
                    <Icon className="w-6 h-6" style={{ color: '#000000' }} />
                  </div>
                </div>
                <div>
                  <h3
                    className="text-2xl uppercase mb-3"
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#000000', opacity: 0.8 }}>
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
