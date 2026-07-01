import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';

const IMAGES = [
  {
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png',
    bg: '#000000',
    panel: '#1a1a1a',
  },
  {
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png',
    bg: '#000000',
    panel: '#1a1a1a',
  },
  {
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png',
    bg: '#000000',
    panel: '#1a1a1a',
  },
  {
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png',
    bg: '#000000',
    panel: '#1a1a1a',
  },
] as const;

const ANIM_MS = 650;
const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';
const ITEM_TRANSITION = `transform ${ANIM_MS}ms ${EASE}, filter ${ANIM_MS}ms ${EASE}, opacity ${ANIM_MS}ms ${EASE}, left ${ANIM_MS}ms ${EASE}, height ${ANIM_MS}ms ${EASE}, bottom ${ANIM_MS}ms ${EASE}`;

type Role = 'center' | 'left' | 'right' | 'back';

function getRole(imageIndex: number, activeIndex: number): Role {
  if (imageIndex === activeIndex) return 'center';
  if (imageIndex === (activeIndex + 3) % 4) return 'left';
  if (imageIndex === (activeIndex + 1) % 4) return 'right';
  return 'back';
}

function getItemStyle(role: Role, isMobile: boolean): CSSProperties {
  const base: CSSProperties = {
    position: 'absolute',
    aspectRatio: '0.6 / 1',
    transform: 'translateX(-50%)',
    transition: ITEM_TRANSITION,
    willChange: 'transform, filter, opacity',
  };

  switch (role) {
    case 'center':
      return {
        ...base,
        transform: `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`,
        filter: 'none',
        opacity: 1,
        zIndex: 20,
        left: '50%',
        height: isMobile ? '60%' : '92%',
        bottom: isMobile ? '22%' : 0,
      };
    case 'left':
      return {
        ...base,
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? '20%' : '30%',
        height: isMobile ? '16%' : '28%',
        bottom: isMobile ? '32%' : '12%',
      };
    case 'right':
      return {
        ...base,
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? '80%' : '70%',
        height: isMobile ? '16%' : '28%',
        bottom: isMobile ? '32%' : '12%',
      };
    case 'back':
      return {
        ...base,
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(4px)',
        opacity: 1,
        zIndex: 5,
        left: '50%',
        height: isMobile ? '13%' : '22%',
        bottom: isMobile ? '32%' : '12%',
      };
  }
}

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`;

export function CollectionPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false,
  );

  useEffect(() => {
    IMAGES.forEach((img) => {
      const el = new Image();
      el.src = img.src;
    });
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Auto-rotate every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        setIsAnimating(true);
        setActiveIndex((prev) => (prev + 1) % 4);
        window.setTimeout(() => setIsAnimating(false), ANIM_MS);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isAnimating]);

  const active = IMAGES[activeIndex];

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: active.bg,
        fontFamily: "'Inter', sans-serif",
        transition: `background-color ${ANIM_MS}ms ${EASE}`,
      }}
    >
      <div className="relative w-full overflow-hidden" style={{ height: '100vh' }}>
        {/* Navbar */}
        <nav className="absolute top-0 left-0 right-0 z-[60] flex items-center justify-between px-6 py-5 sm:px-10">
          <a
            href="#"
            className="text-xl font-bold tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}
          >
            ORAI
          </a>
          <div className="hidden lg:flex items-center gap-6">
            <a href="#team" className="text-sm font-medium transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>
              Team
            </a>
            <a href="#industries" className="text-sm font-medium transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>
              Industries
            </a>
            <a href="#process" className="text-sm font-medium transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>
              Products
            </a>
            <a href="#testimonials" className="text-sm font-medium transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>
              Testimonials
            </a>
            <a href="#pricing" className="text-sm font-medium transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>
              Pricing
            </a>
            <a href="#faq" className="text-sm font-medium transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>
              FAQ
            </a>
            <a href="#about" className="text-sm font-medium transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>
              About
            </a>
          </div>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center px-5 py-2.5 text-sm font-medium rounded-lg transition-opacity hover:opacity-80"
            style={{ fontFamily: "'Space Grotesk', sans-serif", backgroundColor: '#ffffff', color: '#000000' }}
          >
            Contact
          </a>
          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
            onClick={() => {
              const mobileMenu = document.getElementById('orai-mobile-menu');
              mobileMenu?.classList.toggle('hidden');
            }}
          >
            <span className="block w-5 h-0.5" style={{ backgroundColor: '#ffffff' }} />
            <span className="block w-5 h-0.5" style={{ backgroundColor: '#ffffff' }} />
            <span className="block w-3.5 h-0.5" style={{ backgroundColor: '#ffffff' }} />
          </button>
        </nav>

        {/* Mobile menu */}
        <div
          id="orai-mobile-menu"
          className="hidden absolute top-full left-0 right-0 z-[60] p-6 lg:hidden max-h-[80vh] overflow-y-auto"
          style={{ backgroundColor: 'rgba(0,0,0,0.97)', backdropFilter: 'blur(10px)' }}
        >
          <div className="flex flex-col gap-4">
            <a href="#team" className="text-sm font-medium py-2 transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>Team</a>
            <a href="#industries" className="text-sm font-medium py-2 transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>Industries</a>
            <a href="#process" className="text-sm font-medium py-2 transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>Products</a>
            <a href="#testimonials" className="text-sm font-medium py-2 transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>Testimonials</a>
            <a href="#pricing" className="text-sm font-medium py-2 transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>Pricing</a>
            <a href="#about" className="text-sm font-medium py-2 transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>About</a>
            <a href="#faq" className="text-sm font-medium py-2 transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>FAQ</a>
            <a href="#contact" className="text-sm font-medium py-2 transition-opacity hover:opacity-70" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#ffffff' }}>Contact</a>
            <a href="#contact" className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium rounded-lg transition-opacity hover:opacity-80 mt-2" style={{ fontFamily: "'Space Grotesk', sans-serif", backgroundColor: '#ffffff', color: '#000000' }}>
              Contact Us
            </a>
          </div>
        </div>

        {/* Grain overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            zIndex: 50,
            opacity: 0.4,
            backgroundImage: GRAIN_SVG,
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px',
          }}
          aria-hidden
        />

        {/* Giant ghost text - 3D effect */}
        <div
          className="pointer-events-none absolute inset-x-0 flex items-center justify-center"
          style={{ top: '15%', zIndex: 2, padding: '0 2%' }}
        >
          <div
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(60px, 12vw, 180px)',
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#ffffff',
              textAlign: 'center',
              textTransform: 'uppercase',
              animation: 'yellowGlow 3s ease-in-out infinite',
            }}
          >
            START NOW<br />GO BUILD
          </div>
          <style>{`
            @keyframes yellowGlow {
              0%, 100% { textShadow: '0 0 20px rgba(255,215,0,0.3), 0 0 40px rgba(255,215,0,0.2)'; }
              50% { textShadow: '0 0 30px rgba(255,215,0,0.8), 0 0 60px rgba(255,215,0,0.5), 0 0 100px rgba(255,215,0,0.3)'; }
            }
          `}</style>
        </div>

        {/* Carousel */}
        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {IMAGES.map((image, index) => {
            const role = getRole(index, activeIndex);
            return (
              <div key={image.src} style={getItemStyle(role, isMobile)}>
                <img
                  src={image.src}
                  alt=""
                  draggable={false}
                  className="h-full w-full"
                  style={{
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom-left nav */}
        <div
          className="absolute bottom-6 left-4 z-[60] sm:bottom-20 sm:left-24"
        >
        </div>

        {/* Bottom-right link */}
        <a
          href="#team"
          className="absolute bottom-6 right-4 z-[60] flex items-center gap-2 uppercase transition-opacity duration-200 hover:opacity-100 sm:bottom-20 sm:right-10"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(16px, 2.5vw, 32px)',
            fontWeight: 600,
            opacity: 0.95,
            letterSpacing: '-0.01em',
            lineHeight: 1,
            textDecoration: 'none',
            color: '#ffffff',
          }}
        >
          EXPLORE NOW
          <ArrowRight className="h-4 w-4 sm:h-6 sm:w-6" strokeWidth={2.25} />
        </a>
      </div>
    </div>
  );
}
