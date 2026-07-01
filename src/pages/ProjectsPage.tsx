import { ExternalLink } from 'lucide-react';

const PROJECTS = [
  {
    title: 'FinFlow Analytics',
    category: 'SaaS Platform',
    description: 'AI-powered financial analytics dashboard for real-time investment insights.',
    tags: ['React', 'Python', 'OpenAI', 'PostgreSQL'],
    bg: '#F4845F',
    panel: '#F79B7F',
  },
  {
    title: 'MedConnect',
    category: 'AI Website',
    description: 'Smart healthcare platform connecting patients with specialists.',
    tags: ['Next.js', 'TensorFlow', 'Node.js', 'MongoDB'],
    bg: '#6BBF7A',
    panel: '#85CC92',
  },
  {
    title: 'SupplySync',
    category: 'Automation',
    description: 'End-to-end supply chain automation reducing manual workflows by 70%.',
    tags: ['Python', 'Airflow', 'FastAPI', 'Redis'],
    bg: '#E882B4',
    panel: '#ED9DC4',
  },
  {
    title: 'EduPulse',
    category: 'SaaS Platform',
    description: 'Adaptive learning platform that personalizes curriculum.',
    tags: ['React', 'GPT-4', 'Django', 'AWS'],
    bg: '#6EB5FF',
    panel: '#8DC4FF',
  },
  {
    title: 'RetailMind',
    category: 'AI Website',
    description: 'E-commerce intelligence layer for pricing and inventory optimization.',
    tags: ['Vue.js', 'Python', 'Kafka', 'Elasticsearch'],
    bg: '#F4845F',
    panel: '#F79B7F',
  },
  {
    title: 'HR Automate',
    category: 'Automation',
    description: 'Intelligent HR workflows for recruitment and onboarding.',
    tags: ['Node.js', 'OpenAI', 'PostgreSQL', 'React'],
    bg: '#6BBF7A',
    panel: '#85CC92',
  },
];

export function ProjectsPage() {
  return (
    <div style={{ backgroundColor: '#E882B4', minHeight: '100vh' }}>
      <section id="projects" className="px-6 py-20 sm:px-12 w-full">
        <h1
          className="text-4xl sm:text-5xl uppercase mb-6 text-center"
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
        >
          OUR WORK
        </h1>
        <p className="text-sm mb-12 leading-relaxed text-center" style={{ color: '#000000', opacity: 0.8 }}>
          A selection of solutions we've built for businesses across industries.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl p-6 hover:scale-[1.02] transition-transform"
              style={{ backgroundColor: project.panel }}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-xs font-medium uppercase tracking-wider"
                  style={{ color: '#000000', opacity: 0.6 }}
                >
                  {project.category}
                </span>
                <ExternalLink className="w-4 h-4" style={{ color: '#000000', opacity: 0.4 }} />
              </div>

              <h3
                className="text-xl uppercase mb-2"
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
              >
                {project.title}
              </h3>

              <p className="text-xs leading-relaxed mb-4" style={{ color: '#000000', opacity: 0.8 }}>
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-[10px] font-medium rounded-full"
                    style={{ color: '#000000', backgroundColor: 'rgba(0,0,0,0.1)' }}
                  >
                    {tag}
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
