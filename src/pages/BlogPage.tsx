import { Calendar, ArrowRight } from 'lucide-react';

const POSTS = [
  {
    title: 'How AI is Transforming Business Operations in 2026',
    excerpt: 'Explore the latest trends in AI adoption and how businesses are leveraging intelligent automation to stay ahead.',
    date: 'June 15, 2026',
    category: 'AI Trends',
    bg: '#F4845F',
    panel: '#F79B7F',
  },
  {
    title: 'Building Your First SaaS MVP: A Complete Guide',
    excerpt: 'From idea to launch — everything you need to know about building a minimum viable SaaS product.',
    date: 'June 10, 2026',
    category: 'SaaS',
    bg: '#6BBF7A',
    panel: '#85CC92',
  },
  {
    title: '5 Business Processes You Should Automate Today',
    excerpt: 'Discover the top workflows that deliver immediate ROI when automated with AI.',
    date: 'June 5, 2026',
    category: 'Automation',
    bg: '#E882B4',
    panel: '#ED9DC4',
  },
  {
    title: 'The ROI of AI: How to Measure Success',
    excerpt: 'Learn how to track and measure the real business impact of your AI investments.',
    date: 'May 28, 2026',
    category: 'Strategy',
    bg: '#6EB5FF',
    panel: '#8DC4FF',
  },
];

export function BlogPage() {
  return (
    <div style={{ backgroundColor: '#6EB5FF', minHeight: '100vh' }}>
      <section id="blog" className="px-6 py-20 sm:px-12 w-full">
        <h1
          className="text-4xl sm:text-5xl uppercase mb-6 text-center"
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
        >
          BLOG & RESOURCES
        </h1>
        <p className="text-sm mb-12 leading-relaxed text-center" style={{ color: '#000000', opacity: 0.8 }}>
          Insights, guides, and thoughts on AI, SaaS, and business automation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {POSTS.map((post) => (
            <div
              key={post.title}
              className="rounded-2xl p-8 hover:scale-[1.02] transition-transform cursor-pointer"
              style={{ backgroundColor: post.panel }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full"
                  style={{ backgroundColor: 'rgba(0,0,0,0.1)', color: '#000000' }}
                >
                  {post.category}
                </span>
                <span className="text-xs flex items-center gap-1" style={{ color: '#000000', opacity: 0.6 }}>
                  <Calendar className="w-3 h-3" />
                  {post.date}
                </span>
              </div>

              <h3
                className="text-xl uppercase mb-3"
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
              >
                {post.title}
              </h3>

              <p className="text-sm leading-relaxed mb-4" style={{ color: '#000000', opacity: 0.8 }}>
                {post.excerpt}
              </p>

              <span className="inline-flex items-center gap-1 text-sm font-medium" style={{ color: '#000000' }}>
                Read more <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
