import { PresetNavLink } from '../_shared/components/PresetNavLink';
import { Mail, MapPin, Phone } from 'lucide-react';

export function ToonFooter({ panelColor }: { panelColor: string }) {
  return (
    <footer
      className="py-12 text-center text-xs tracking-wider"
      style={{ backgroundColor: panelColor, color: '#000000', opacity: 0.8 }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 text-left">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: '#000000' }}>Solutions</h4>
            <div className="flex flex-col gap-2">
              <PresetNavLink target={{ kind: 'route', path: 'solutions' }} className="hover:opacity-70 transition-opacity text-[11px]">AI Websites</PresetNavLink>
              <PresetNavLink target={{ kind: 'route', path: 'solutions' }} className="hover:opacity-70 transition-opacity text-[11px]">SaaS Applications</PresetNavLink>
              <PresetNavLink target={{ kind: 'route', path: 'solutions' }} className="hover:opacity-70 transition-opacity text-[11px]">Business Automation</PresetNavLink>
              <PresetNavLink target={{ kind: 'route', path: 'solutions' }} className="hover:opacity-70 transition-opacity text-[11px]">AI Chatbots</PresetNavLink>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: '#000000' }}>Company</h4>
            <div className="flex flex-col gap-2">
              <PresetNavLink target={{ kind: 'route', path: 'about' }} className="hover:opacity-70 transition-opacity text-[11px]">About</PresetNavLink>
              <PresetNavLink target={{ kind: 'route', path: 'blog' }} className="hover:opacity-70 transition-opacity text-[11px]">Blog</PresetNavLink>
              <PresetNavLink target={{ kind: 'route', path: 'contact' }} className="hover:opacity-70 transition-opacity text-[11px]">Contact</PresetNavLink>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: '#000000' }}>Resources</h4>
            <div className="flex flex-col gap-2">
              <PresetNavLink target={{ kind: 'route', path: 'projects' }} className="hover:opacity-70 transition-opacity text-[11px]">Projects</PresetNavLink>
              <PresetNavLink target={{ kind: 'route', path: 'case-studies' }} className="hover:opacity-70 transition-opacity text-[11px]">Case Studies</PresetNavLink>
              <PresetNavLink target={{ kind: 'route', path: 'testimonials' }} className="hover:opacity-70 transition-opacity text-[11px]">Testimonials</PresetNavLink>
              <PresetNavLink target={{ kind: 'route', path: 'pricing' }} className="hover:opacity-70 transition-opacity text-[11px]">Pricing</PresetNavLink>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: '#000000' }}>Contact</h4>
            <div className="flex flex-col gap-2">
              <a href="mailto:oraii.support@gmail.com" className="flex items-center gap-1.5 hover:opacity-70 transition-opacity text-[11px]">
                <Mail className="w-3 h-3" /> oraii.support@gmail.com
              </a>
              <a href="tel:+910354907987" className="flex items-center gap-1.5 hover:opacity-70 transition-opacity text-[11px]">
                <Phone className="w-3 h-3" /> +91-0354907987
              </a>
              <span className="flex items-center gap-1.5 text-[11px]">
                <MapPin className="w-3 h-3" /> Faridabad, Haryana
              </span>
            </div>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
          <p className="text-[10px] uppercase tracking-wider">&copy; 2026 ORAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
