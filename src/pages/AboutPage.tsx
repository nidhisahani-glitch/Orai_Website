import { Target, Users, Lightbulb, ArrowRight } from 'lucide-react';

export function AboutPage() {
  return (
    <div style={{ backgroundColor: '#F4845F', minHeight: '100vh' }}>
      <section id="about" className="px-6 py-20 sm:px-12 w-full">
        <h1
          className="text-4xl sm:text-5xl uppercase mb-6 text-center"
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
        >
          ABOUT ORAI
        </h1>
        <p className="text-sm mb-12 leading-relaxed text-center" style={{ color: '#000000', opacity: 0.8 }}>
          We build the AI that builds your business. A team of engineers, designers, and strategists
          who believe every business deserves access to intelligent technology.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: Target,
              title: 'Results First',
              description: 'Every line of code we write is measured against business impact.',
              panel: '#85CC92',
            },
            {
              icon: Lightbulb,
              title: 'AI-Native Thinking',
              description: "AI isn't an add-on — it's the foundation of everything we build.",
              panel: '#ED9DC4',
            },
            {
              icon: Users,
              title: 'Partnership',
              description: "We don't just deliver projects. We become an extension of your team.",
              panel: '#8DC4FF',
            },
          ].map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="rounded-2xl p-8"
                style={{ backgroundColor: value.panel }}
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
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#000000', opacity: 0.8 }}>
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2
              className="text-3xl uppercase mb-6"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
            >
              FROM IDEA TO INTELLIGENCE
            </h2>
            <div className="space-y-4 text-sm leading-relaxed" style={{ color: '#000000', opacity: 0.8 }}>
              <p>
                We started ORAI with a simple observation: businesses know they need AI, but most
                don't know where to start. The gap between potential and implementation is where
                value dies.
              </p>
              <p>
                Our team bridges that gap. We speak both business and engineering fluently,
                translating complex requirements into elegant technical solutions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { number: '50+', label: 'Projects' },
              { number: '98%', label: 'Retention' },
              { number: '3x', label: 'Avg ROI' },
              { number: '24/7', label: 'Support' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl p-6 text-center"
                style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}
              >
                <span
                  className="text-3xl block mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
                >
                  {stat.number}
                </span>
                <span
                  className="text-xs uppercase tracking-wider"
                  style={{ color: '#000000', opacity: 0.6 }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold uppercase rounded-full transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#000000', color: '#ffffff' }}
          >
            Let's talk
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
