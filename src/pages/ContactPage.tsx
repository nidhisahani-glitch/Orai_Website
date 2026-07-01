import { Mail, MapPin, Clock, Send, Phone, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

const OPTIONS = [
  'AI Website', 'SaaS Platform', 'Automation', 'Custom Solution',
  'AI Apps', 'Prompt Engineering', 'Chatbots', 'AI Agents',
  'Data Analytics', 'Workflow Automation',
];

export function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    interests: [] as string[],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);

  const handleInterestToggle = (option: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(option)
        ? prev.interests.filter((i) => i !== option)
        : [...prev.interests, option],
    }));
  };

  const handleSendMessage = () => {
    const subject = encodeURIComponent('Project Inquiry - ORAI');
    const interests = formData.interests.length > 0 ? formData.interests.join(', ') : 'Not specified';
    const body = encodeURIComponent(
      `Hi ORAI Team,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nInterested In: ${interests}\n\nRequirements:\n${formData.message}\n\nBest regards,\n${formData.name}`
    );
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=oraii.support@gmail.com&su=${subject}&body=${body}`, '_blank');
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hi ORAI Team! I would like to book a meeting to discuss my project.');
    window.open(`https://wa.me/919354907987?text=${message}`, '_blank');
  };

  return (
    <div ref={containerRef} style={{ backgroundColor: '#0a0a1a', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Animated glowing orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(244,132,95,0.3) 0%, transparent 70%)',
          filter: 'blur(60px)', y: y1,
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(110,181,255,0.3) 0%, transparent 70%)',
          filter: 'blur(60px)', y: y2,
        }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(232,130,180,0.3) 0%, transparent 70%)',
          filter: 'blur(50px)', y: y3, rotate,
        }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <section id="contact" className="px-6 pt-2 pb-16 sm:px-12 w-full relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-10 text-center">
            <span
              className="text-[11px] font-semibold uppercase tracking-widest block mb-3"
              style={{ color: '#F4845F' }}
            >
              Let's Connect
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold uppercase mb-4"
              style={{ fontFamily: "'Outfit', sans-serif", color: '#fff' }}
            >
              GET IN TOUCH
            </h2>
            <p
              className="text-sm leading-relaxed max-w-lg mx-auto"
              style={{ color: '#fff', opacity: 0.6 }}
            >
              Have a problem that needs an intelligent solution? We'd love to hear about it.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Form */}
            <div
              className="lg:col-span-3 rounded-2xl p-8 relative"
              style={{
                backgroundColor: 'rgba(255,255,255,0.05)',
                border: '2px solid rgba(244,132,95,0.4)',
              }}
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #F4845F, transparent)' }} />

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: '#F4845F' }}>
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-lg focus:outline-none"
                      style={{ backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(244,132,95,0.3)', color: '#fff', fontFamily: "'Outfit', sans-serif" }}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: '#F4845F' }}>
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-lg focus:outline-none"
                      style={{ backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(244,132,95,0.3)', color: '#fff', fontFamily: "'Outfit', sans-serif" }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: '#6BBF7A' }}>
                    What are you looking to build?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {OPTIONS.map((option) => {
                      const isSelected = formData.interests.includes(option);
                      return (
                        <button
                          type="button"
                          key={option}
                          onClick={() => handleInterestToggle(option)}
                          className="px-4 py-2.5 text-sm rounded-lg cursor-pointer"
                          style={{
                            color: '#fff',
                            backgroundColor: isSelected ? 'rgba(107,191,122,0.3)' : 'rgba(255,255,255,0.05)',
                            border: isSelected ? '1px solid #6BBF7A' : '1px solid rgba(107,191,122,0.3)',
                            fontFamily: "'Outfit', sans-serif",
                          }}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-widest mb-2" style={{ color: '#6EB5FF' }}>
                    Tell us about your Requirements / Problems
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Describe your requirements, challenges, and goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 text-sm rounded-lg focus:outline-none resize-none"
                    style={{ backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(110,181,255,0.3)', color: '#fff', fontFamily: "'Outfit', sans-serif" }}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold uppercase rounded-full"
                  style={{ backgroundColor: '#F4845F', color: '#fff', fontFamily: "'Outfit', sans-serif" }}
                >
                  Send message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Info Cards */}
            <div className="lg:col-span-2 space-y-4">
              <div
                className="rounded-2xl p-6 relative"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: '2px solid rgba(110,181,255,0.4)',
                }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #6EB5FF, transparent)' }} />
                <h3
                  className="text-lg uppercase mb-5"
                  style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#fff' }}
                >
                  CONTACT INFO
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(254,240,138,0.15)', border: '1px solid rgba(254,240,138,0.4)' }}>
                      <Mail className="w-5 h-5" style={{ color: '#FEF08A' }} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest mb-1" style={{ color: '#FEF08A' }}>Email</p>
                      <a href="mailto:oraii.support@gmail.com" className="text-sm" style={{ color: '#fff', fontFamily: "'Outfit', sans-serif" }}>
                        oraii.support@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(107,191,122,0.15)', border: '1px solid rgba(107,191,122,0.4)' }}>
                      <MapPin className="w-5 h-5" style={{ color: '#6BBF7A' }} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest mb-1" style={{ color: '#6BBF7A' }}>Location</p>
                      <p className="text-sm" style={{ color: '#fff', fontFamily: "'Outfit', sans-serif" }}>Faridabad, Haryana, India</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(110,181,255,0.15)', border: '1px solid rgba(110,181,255,0.4)' }}>
                      <Clock className="w-5 h-5" style={{ color: '#6EB5FF' }} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest mb-1" style={{ color: '#6EB5FF' }}>Response Time</p>
                      <p className="text-sm" style={{ color: '#fff', fontFamily: "'Outfit', sans-serif" }}>Within 24 hours</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(232,130,180,0.15)', border: '1px solid rgba(232,130,180,0.4)' }}>
                      <Phone className="w-5 h-5" style={{ color: '#E882B4' }} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest mb-1" style={{ color: '#E882B4' }}>Phone</p>
                      <a href="tel:+919354907987" className="text-sm" style={{ color: '#fff', fontFamily: "'Outfit', sans-serif" }}>
                        +91-9354907987
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="rounded-2xl p-6 relative"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: '2px solid rgba(37,211,102,0.4)',
                }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #25D366, transparent)' }} />
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5" style={{ color: '#25D366' }} />
                  <h3
                    className="text-lg uppercase"
                    style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#fff' }}
                  >
                    QUICK SOLUTIONS
                  </h3>
                </div>
                <p className="text-xs mb-4 leading-relaxed" style={{ color: '#fff', opacity: 0.6 }}>
                  Book a meeting to get your quick solutions. No pitch, just results.
                </p>
                <button
                  onClick={handleWhatsApp}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold uppercase rounded-full"
                  style={{ backgroundColor: '#25D366', color: '#fff', fontFamily: "'Outfit', sans-serif" }}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Book a meeting to get your quick solutions
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}