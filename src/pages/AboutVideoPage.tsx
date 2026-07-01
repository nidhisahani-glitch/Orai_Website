export function AboutVideoPage() {
  return (
    <div id="about" style={{ backgroundColor: '#0a0a0a' }}>
      <section className="px-6 py-8 sm:px-12 w-full">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left - Video */}
          <div className="flex flex-col items-center">
            <div className="text-center mb-4">
              <h2
                className="text-xl sm:text-2xl font-bold"
                style={{ fontFamily: "'Outfit', sans-serif", color: '#fff' }}
              >
                Meet Nidhi Sahani
              </h2>
              <p className="text-xs sm:text-sm mt-1" style={{ color: '#FFD700' }}>
                Founder & AI Engineer, ORAI
              </p>
            </div>
            <div
              className="w-full h-full min-h-[400px] rounded-3xl overflow-hidden relative"
              style={{
                border: '3px solid #FFD700',
              }}
            >
              <video
                src={`${import.meta.env.BASE_URL}orai-video.mp4`}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 rounded-3xl" style={{ background: 'linear-gradient(180deg, transparent 60%, rgba(10,10,10,0.4) 100%)' }} />
            </div>
          </div>

          {/* Right - About Content */}
          <div className="max-h-[70vh] overflow-y-auto pr-2" style={{ scrollbarWidth: 'thin', scrollbarColor: '#FFD700 transparent' }}>
            <span
              className="text-[11px] font-semibold uppercase tracking-widest block mb-2"
              style={{ color: '#FFD700' }}
            >
              About ORAI
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold uppercase mb-4"
              style={{ fontFamily: "'Outfit', sans-serif", color: '#fff' }}
            >
              I Didn't Start ORAI to Build<br />
              <span style={{ color: '#FFD700' }}>Another AI Company.</span>
            </h2>

            <div className="space-y-3 text-sm leading-relaxed" style={{ color: '#fff', opacity: 0.75 }}>
              <p>I started ORAI because I witnessed something extraordinary.</p>
              <p>I saw a machine hold a conversation.<br />
              Not answer a question. Not generate text.<br />
              Actually communicate.</p>
              <p>I spent years studying Artificial Intelligence—training models, building chatbots, experimenting with machine learning, and solving hundreds of problems just to understand one thing:</p>
              <p className="font-semibold" style={{ color: '#FFD700' }}>What happens when intelligence becomes interactive?</p>
              <p>Then I started building real systems.<br />
              Voice agents that spoke in multiple languages.<br />
              AI that negotiated with influencers.<br />
              Systems that understood human intent and executed tasks autonomously.</p>
              <p>And that's when I realized we're standing at the beginning of a massive shift.</p>
              <p>For decades, software has required humans to learn its language—click buttons, fill forms, follow workflows.<br />
              The next generation of technology will do the opposite.</p>
              <p className="font-semibold" style={{ color: '#FFD700' }}>Technology will understand us.<br />
              It will listen, speak, reason, and act.</p>
              <p>That's the future I want to build.</p>
              <p>ORAI exists because I believe every business deserves intelligent systems that don't just process information—they participate in work.</p>
              <p>I don't see AI as a feature.<br />
              I see it as a new workforce.<br />
              A workforce that never sleeps, learns continuously, and enables people to focus on creativity, strategy, and human connection.</p>
              <p>As a founder, my mission is simple:</p>
              <p className="font-semibold" style={{ color: '#FFD700' }}>To make human-like intelligence accessible to every organization, regardless of its size.</p>
              <p>We're not building bots.<br />
              We're building digital teammates.<br />
              And we're only getting started.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}