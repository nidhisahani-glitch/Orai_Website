import { ExternalLink } from 'lucide-react';

const CASE_STUDIES = [
  {
    title: 'FinFlow Analytics',
    client: 'FinTech Startup',
    category: 'SaaS Platform',
    description: 'Built an AI-powered financial analytics dashboard that processes 10M+ transactions daily, providing real-time insights and fraud detection.',
    results: ['3x faster reporting', '99.9% accuracy', '$2M saved annually'],
    bg: '#F4845F',
    panel: '#F79B7F',
  },
  {
    title: 'MedConnect',
    client: 'Healthcare Provider',
    category: 'AI Website',
    description: 'Developed a smart patient-doctor matching platform using AI to analyze symptoms, specialties, and availability.',
    results: ['40% faster appointments', '95% patient satisfaction', '50% reduced no-shows'],
    bg: '#6BBF7A',
    panel: '#85CC92',
  },
  {
    title: 'SupplySync',
    client: 'Logistics Company',
    category: 'Automation',
    description: 'Automated end-to-end supply chain workflows, from order processing to delivery tracking, using intelligent automation.',
    results: ['70% less manual work', '2x faster processing', '99.5% accuracy'],
    bg: '#E882B4',
    panel: '#ED9DC4',
  },
  {
    title: 'EduPulse',
    client: 'EdTech Platform',
    category: 'SaaS Platform',
    description: 'Created an adaptive learning platform that personalizes curriculum based on individual student performance and learning styles.',
    results: ['60% better engagement', '35% improved scores', '50K+ students'],
    bg: '#6EB5FF',
    panel: '#8DC4FF',
  },
  {
    title: 'RetailMind',
    client: 'E-Commerce Giant',
    category: 'AI Website',
    description: 'Implemented AI-driven dynamic pricing and inventory optimization, reducing stockouts by 80%.',
    results: ['25% revenue increase', '80% fewer stockouts', 'Real-time analytics'],
    bg: '#F4845F',
    panel: '#F79B7F',
  },
  {
    title: 'HR Automate',
    client: 'Enterprise Corp',
    category: 'Automation',
    description: 'Streamlined recruitment, onboarding, and performance tracking with intelligent HR workflows.',
    results: ['50% faster hiring', '90% automated tasks', 'Better candidate experience'],
    bg: '#6BBF7A',
    panel: '#85CC92',
  },
];

export function CaseStudiesPage() {
  return (
    <div style={{ backgroundColor: '#F4845F', minHeight: '100vh' }}>
      <section id="case-studies" className="px-6 py-20 sm:px-12 w-full">
        <h1
          className="text-4xl sm:text-5xl uppercase mb-6 text-center"
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
        >
          CASE STUDIES
        </h1>
        <p className="text-sm mb-12 leading-relaxed text-center" style={{ color: '#000000', opacity: 0.8 }}>
          Real results from real projects. See how we've helped businesses transform.
        </p>

        <div className="space-y-8">
          {CASE_STUDIES.map((study) => (
            <div
              key={study.title}
              className="rounded-2xl p-8 hover:scale-[1.01] transition-transform"
              style={{ backgroundColor: study.panel }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider" style={{ color: '#000000', opacity: 0.6 }}>
                    {study.category} — {study.client}
                  </span>
                  <h3
                    className="text-2xl uppercase mt-1"
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
                  >
                    {study.title}
                  </h3>
                </div>
                <ExternalLink className="w-5 h-5 mt-2 md:mt-0" style={{ color: '#000000', opacity: 0.4 }} />
              </div>

              <p className="text-sm leading-relaxed mb-6" style={{ color: '#000000', opacity: 0.8 }}>
                {study.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {study.results.map((result) => (
                  <span
                    key={result}
                    className="px-3 py-1.5 text-xs font-medium rounded-full"
                    style={{ color: '#000000', backgroundColor: 'rgba(0,0,0,0.1)' }}
                  >
                    {result}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
