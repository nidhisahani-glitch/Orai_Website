import { CollectionPage } from './CollectionPage';
import { TeamPage } from './TeamPage';
import { IndustriesPage } from './IndustriesPage';
import { ProcessWorkPage } from './ProcessWorkPage';
import { TestimonialsPage } from './TestimonialsPage';
import { PricingPage } from './PricingPage';
import { ContactPage } from './ContactPage';
import { FaqPage } from './FaqPage';
import { AboutVideoPage } from './AboutVideoPage';

export function HomePage() {
  return (
    <>
      <CollectionPage />
      <AboutVideoPage />
      <div id="team" className="scroll-mt-8"><TeamPage /></div>
      <div id="industries" className="scroll-mt-8"><IndustriesPage /></div>
      <div id="process" className="scroll-mt-8"><ProcessWorkPage /></div>
      <div id="testimonials" className="scroll-mt-8"><TestimonialsPage /></div>
      <div id="pricing" className="scroll-mt-8"><PricingPage /></div>
      <div id="contact" className="scroll-mt-8"><ContactPage /></div>
      <div id="faq" className="scroll-mt-8"><FaqPage /></div>
    </>
  );
}
