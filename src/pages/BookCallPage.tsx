import { Calendar, Mail, Phone, MapPin } from 'lucide-react';

export function BookCallPage() {
  return (
    <div style={{ backgroundColor: '#F4845F', minHeight: '100vh' }}>
      <section id="book-call" className="px-6 py-20 sm:px-12 w-full">
        <h1
          className="text-4xl sm:text-5xl uppercase mb-6 text-center"
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
        >
          BOOK A DISCOVERY CALL
        </h1>
        <p className="text-sm mb-12 leading-relaxed text-center" style={{ color: '#000000', opacity: 0.8 }}>
          Let's discuss your project. No pitch, just a conversation about your challenges and how we can help.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl p-8" style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}>
            <h3
              className="text-xl uppercase mb-6"
              style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
            >
              SCHEDULE A CALL
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thanks! We'll get back to you to schedule your call.");
                (e.target as HTMLFormElement).reset();
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  required
                  className="w-full px-4 py-3 text-sm rounded-lg focus:outline-none"
                  style={{ backgroundColor: 'rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.2)', color: '#000000' }}
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  required
                  className="w-full px-4 py-3 text-sm rounded-lg focus:outline-none"
                  style={{ backgroundColor: 'rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.2)', color: '#000000' }}
                />
              </div>
              <input
                type="email"
                placeholder="Email"
                required
                className="w-full px-4 py-3 text-sm rounded-lg focus:outline-none"
                style={{ backgroundColor: 'rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.2)', color: '#000000' }}
              />
              <input
                type="tel"
                placeholder="Phone"
                className="w-full px-4 py-3 text-sm rounded-lg focus:outline-none"
                style={{ backgroundColor: 'rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.2)', color: '#000000' }}
              />
              <select
                className="w-full px-4 py-3 text-sm rounded-lg focus:outline-none"
                style={{ backgroundColor: 'rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.2)', color: '#000000' }}
              >
                <option value="">What are you interested in?</option>
                <option value="ai-website">AI Website</option>
                <option value="saas">SaaS Platform</option>
                <option value="automation">Automation</option>
                <option value="chatbot">AI Chatbot</option>
                <option value="custom">Custom AI Solution</option>
              </select>
              <textarea
                placeholder="Tell us about your project..."
                rows={4}
                className="w-full px-4 py-3 text-sm rounded-lg focus:outline-none resize-none"
                style={{ backgroundColor: 'rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.2)', color: '#000000' }}
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-8 py-3 text-sm font-bold uppercase rounded-full transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#000000', color: '#ffffff' }}
              >
                Book Call
                <Calendar className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl p-8" style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}>
              <h3
                className="text-xl uppercase mb-4"
                style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
              >
                WHAT TO EXPECT
              </h3>
              <ul className="space-y-3 text-sm" style={{ color: '#000000', opacity: 0.8 }}>
                <li>• 30-minute focused conversation</li>
                <li>• No sales pitch, just understanding</li>
                <li>• Discuss your challenges and goals</li>
                <li>• Get initial thoughts and recommendations</li>
                <li>• Decide if we're the right fit</li>
              </ul>
            </div>

            <div className="rounded-2xl p-8" style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}>
              <h3
                className="text-xl uppercase mb-4"
                style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#000000' }}
              >
                CONTACT DIRECTLY
              </h3>
              <div className="space-y-3">
                <a href="mailto:oraii.support@gmail.com" className="flex items-center gap-2 text-sm transition-opacity hover:opacity-80" style={{ color: '#000000' }}>
                  <Mail className="w-4 h-4" />
                  oraii.support@gmail.com
                </a>
                <a href="tel:+910354907987" className="flex items-center gap-2 text-sm transition-opacity hover:opacity-80" style={{ color: '#000000' }}>
                  <Phone className="w-4 h-4" />
                  +91-0354907987
                </a>
                <span className="flex items-center gap-2 text-sm" style={{ color: '#000000' }}>
                  <MapPin className="w-4 h-4" />
                  Faridabad, Haryana, India
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
