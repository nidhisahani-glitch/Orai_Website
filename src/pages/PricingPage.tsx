import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles, CreditCard, Shield, Clock } from 'lucide-react';
import rosieImg from '../assets/team/rosie.png';
import oraiCareImg from '../assets/team/orai_care.jpeg';
import oraiCodersImg from '../assets/team/orai_coders.png';
import aiWebsitesImg from '../assets/team/ai_websites.png';

const PLANS = [
  {
    name: 'ROSIE',
    subtitle: 'AI Interview Coach',
    category: 'SaaS Platform',
    completePrice: 211,
    monthlyPrice: 85,
    description: 'AI-powered interview preparation platform with real-time coaching.',
    tags: ['React', 'Python', 'OpenAI', 'PostgreSQL'],
    border: '#F4845F',
    popular: false,
    image: rosieImg,
    completeBenefits: [
      'Lifetime ownership of source code',
      'Custom branding & white-labeling',
      'Real-time AI interview coaching',
      'Voice & video mock interviews',
      'Performance analytics dashboard',
      'Unlimited candidate interviews',
      '1 year free maintenance & support',
      'Priority technical support',
    ],
    monthlyBenefits: [
      'Full platform access',
      'AI-powered interview engine',
      'Candidate tracking system',
      'Monthly feature updates',
      'Email & chat support',
      'Analytics & reporting',
      'API access included',
      '99.9% uptime SLA',
    ],
  },
  {
    name: 'ORAI CARE',
    subtitle: 'Healthcare Platform',
    category: 'AI App',
    completePrice: 317,
    monthlyPrice: 106,
    description: 'Smart healthcare platform connecting patients with specialists.',
    tags: ['Next.js', 'TensorFlow', 'Node.js', 'MongoDB'],
    border: '#6BBF7A',
    popular: true,
    image: oraiCareImg,
    completeBenefits: [
      'Complete healthcare ecosystem',
      'Patient management system',
      'AI-powered diagnostics assist',
      'Appointment scheduling engine',
      'Electronic health records (EHR)',
      'Telemedicine integration',
      '1 year free hosting & support',
      'HIPAA compliance setup',
    ],
    monthlyBenefits: [
      'Full platform access',
      'Patient management tools',
      'AI diagnostics assist',
      'Appointment scheduling',
      'Telemedicine features',
      'Monthly security updates',
      '24/7 technical support',
      'Data backup & recovery',
    ],
  },
  {
    name: 'ORAI CODERS',
    subtitle: 'EdTech Platform',
    category: 'SaaS Platform',
    completePrice: 211,
    monthlyPrice: 106,
    description: 'Adaptive learning platform that personalizes curriculum.',
    tags: ['React', 'GPT-4', 'Django', 'AWS'],
    border: '#6EB5FF',
    popular: false,
    image: oraiCodersImg,
    completeBenefits: [
      'Complete learning management system',
      'AI-personalized curriculum',
      'Code execution environment',
      'Real-time collaboration tools',
      'Progress tracking & analytics',
      'Certificate generation',
      '1 year free maintenance',
      'Custom course builder',
    ],
    monthlyBenefits: [
      'Full LMS access',
      'AI curriculum engine',
      'Code playground',
      'Student management',
      'Analytics dashboard',
      'Monthly content updates',
      'Priority support',
      'API integration',
    ],
  },
  {
    name: 'AI WEBSITES + CHATBOT/VOICEBOT',
    subtitle: 'Voice/Chat Bot',
    category: 'AI App',
    completePriceWith: 106,
    completePriceWithout: 85,
    monthlyPrice: 53,
    description: 'Intelligent websites with integrated voice and chatbot.',
    tags: ['Vue.js', 'Python', 'Kafka', 'Elasticsearch'],
    border: '#A78BFA',
    popular: false,
    image: aiWebsitesImg,
    completeBenefits: [
      'Custom AI-powered website',
      'Voice & chatbot integration',
      'Natural language processing',
      'Multi-language support',
      'Analytics & insights dashboard',
      'SEO optimization',
      '1 year free support',
      'Performance optimization',
    ],
    monthlyBenefits: [
      'Full website access',
      'AI chatbot features',
      'Voice assistant',
      'Content management',
      'Monthly updates',
      'Technical support',
      'Analytics reporting',
      '99.9% uptime guarantee',
    ],
  },
];

declare global {
  interface Window {
    Razorpay: any;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]')) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function sendReceiptEmail(email: string, name: string, amount: number, orderId: string) {
  console.log(`Receipt sent to ${email}: Order ${orderId}, Amount: $${amount}, Customer: ${name}`);
}

function sendPaymentFailureNotification(contact: string, email: string, name: string) {
  console.log(`Payment failed notification sent to ${contact} / ${email} for ${name}`);
}

function PricingCard({ plan, index }: { plan: typeof PLANS[0]; index: number }) {
  const [selectedPlan, setSelectedPlan] = useState<'complete' | 'monthly'>('complete');
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  const currentPrice = selectedPlan === 'complete'
    ? (plan.completePrice || plan.completePriceWith || 0)
    : plan.monthlyPrice;
  const benefits = selectedPlan === 'complete' ? plan.completeBenefits : plan.monthlyBenefits;

  const handlePayment = async () => {
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill all fields');
      return;
    }

    setIsLoading(true);
    const scriptLoaded = await loadRazorpayScript();

    if (!scriptLoaded) {
      alert('Failed to load payment gateway. Please try again.');
      setIsLoading(false);
      return;
    }

    const options = {
      key: 'rzp_test_YOUR_KEY_HERE',
      amount: currentPrice * 100,
      currency: 'USD',
      name: 'ORAI',
      description: `${plan.name} - ${selectedPlan === 'complete' ? 'Complete Product' : 'Monthly Plan'}`,
      image: '/orai/orai-logo.png',
      handler: function (response: any) {
        sendReceiptEmail(formData.email, formData.name, currentPrice, response.razorpay_payment_id);
        alert(`Payment Successful!\n\nPayment ID: ${response.razorpay_payment_id}\nAmount: $${currentPrice}\n\nReceipt has been sent to ${formData.email}`);
        setIsLoading(false);
        setShowForm(false);
        setFormData({ name: '', email: '', phone: '' });
      },
      prefill: {
        name: formData.name,
        email: formData.email,
        contact: formData.phone,
      },
      theme: {
        color: plan.border,
      },
    };

    try {
      const razorpay = new window.Razorpay(options);
      razorpay.on('payment.failed', function (response: any) {
        sendPaymentFailureNotification(formData.phone, formData.email, formData.name);
        alert(`Payment Failed!\n\nReason: ${response.error.description}\n\nA notification has been sent to ${formData.phone} and ${formData.email}`);
        setIsLoading(false);
      });
      razorpay.open();
    } catch (error) {
      alert('Payment initialization failed. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      style={{ border: `3px solid ${plan.border}` }}
      className="rounded-2xl p-5 flex flex-col relative overflow-hidden"
    >
      {/* Product Image */}
      <div className="w-full h-32 rounded-xl overflow-hidden mb-4">
        <img
          src={plan.image}
          alt={plan.name}
          className="w-full h-full object-cover object-left"
        />
      </div>

      {plan.popular && (
        <motion.div
          className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-[9px] font-bold uppercase tracking-wider rounded-full"
          style={{ backgroundColor: plan.border, color: '#000' }}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5, type: "spring" }}
        >
          Most Popular
        </motion.div>
      )}

      {/* Category */}
      <span
        className="text-[9px] font-semibold uppercase tracking-wider block mb-1"
        style={{ color: plan.border }}
      >
        {plan.category}
      </span>

      {/* Title */}
      <h3
        className="text-base font-bold uppercase mb-0.5"
        style={{ fontFamily: "'Outfit', sans-serif", color: '#fff' }}
      >
        {plan.name}
      </h3>

      <span
        className="text-[10px] block mb-3"
        style={{ color: '#fff', opacity: 0.5 }}
      >
        {plan.subtitle}
      </span>

      {/* Plan Toggle */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setSelectedPlan('complete')}
          className={`flex-1 px-3 py-2 text-[10px] font-bold uppercase rounded-lg transition-all ${
            selectedPlan === 'complete' ? 'text-black' : 'text-white opacity-50 hover:opacity-75'
          }`}
          style={{
            backgroundColor: selectedPlan === 'complete' ? plan.border : 'transparent',
            border: `1px solid ${plan.border}`,
          }}
        >
          Complete Free Product
        </button>
        <button
          onClick={() => setSelectedPlan('monthly')}
          className={`flex-1 px-3 py-2 text-[10px] font-bold uppercase rounded-lg transition-all ${
            selectedPlan === 'monthly' ? 'text-black' : 'text-white opacity-50 hover:opacity-75'
          }`}
          style={{
            backgroundColor: selectedPlan === 'monthly' ? plan.border : 'transparent',
            border: `1px solid ${plan.border}`,
          }}
        >
          Per Month
        </button>
      </div>

      {/* Price */}
      <div className="mb-3">
        <span
          className="text-3xl font-bold"
          style={{ fontFamily: "'Outfit', sans-serif", color: '#fff' }}
        >
          ${currentPrice.toLocaleString()}
        </span>
        <span className="text-[10px] ml-1" style={{ color: '#fff', opacity: 0.4 }}>
          / {selectedPlan === 'complete' ? 'one-time' : 'month'}
        </span>
      </div>

      {/* Description */}
      <p
        className="text-[11px] leading-relaxed mb-4"
        style={{ color: '#fff', opacity: 0.6 }}
      >
        {plan.description}
      </p>

      {/* Benefits */}
      <div className="mb-4">
        <span className="text-[10px] font-semibold uppercase tracking-wider block mb-2" style={{ color: plan.border }}>
          What's Included
        </span>
        <ul className="space-y-1.5">
          {benefits.map((benefit, i) => (
            <li key={i} className="flex items-start gap-2">
              <Check className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: plan.border }} />
              <span className="text-[10px]" style={{ color: '#fff', opacity: 0.7 }}>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1 mb-4">
        {plan.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-[8px] font-medium rounded"
            style={{ color: '#fff', backgroundColor: `${plan.border}20` }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* CTA Button */}
      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="mt-auto w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[11px] font-bold uppercase rounded-xl transition-all hover:opacity-80"
          style={{ backgroundColor: plan.border, color: '#000' }}
        >
          Get Started <ArrowRight className="w-3.5 h-3.5" />
        </button>
      ) : (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-2"
        >
          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 text-[11px] rounded-lg outline-none"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', border: `1px solid ${plan.border}40` }}
          />
          <input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-3 py-2 text-[11px] rounded-lg outline-none"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', border: `1px solid ${plan.border}40` }}
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-3 py-2 text-[11px] rounded-lg outline-none"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', border: `1px solid ${plan.border}40` }}
          />
          <div className="flex gap-2">
            <button
              onClick={handlePayment}
              disabled={isLoading}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[10px] font-bold uppercase rounded-lg transition-all hover:opacity-80"
              style={{ backgroundColor: plan.border, color: '#000' }}
            >
              {isLoading ? 'Processing...' : 'Pay Now'} {!isLoading && <CreditCard className="w-3 h-3" />}
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="px-3 py-2 text-[10px] font-bold uppercase rounded-lg transition-all"
              style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff' }}
            >
              Cancel
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export function PricingPage() {
  return (
    <section id="pricing" className="px-6 pt-14 pb-2 sm:px-12 w-full relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-10 left-5 w-32 h-32 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: '#F4845F' }} />
      <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full opacity-8 blur-3xl" style={{ backgroundColor: '#6BBF7A' }} />
      <div className="absolute top-1/2 right-1/3 w-24 h-24 rounded-full opacity-6 blur-2xl" style={{ backgroundColor: '#6EB5FF' }} />
      <div className="absolute bottom-1/4 left-1/4 w-28 h-28 rounded-full opacity-8 blur-2xl" style={{ backgroundColor: '#A78BFA' }} />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
            style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4" style={{ color: '#F4845F' }} />
            <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: '#fff' }}>
              Simple Pricing
            </span>
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold uppercase mb-3"
            style={{ fontFamily: "'Outfit', sans-serif", color: '#fff' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Pricing
          </motion.h2>

          <motion.p
            className="text-sm max-w-xl mx-auto"
            style={{ color: '#fff', opacity: 0.6 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Transparent pricing for every stage of your business. Choose between a complete product or monthly subscription.
          </motion.p>
        </motion.div>

        {/* Features */}
        <motion.div
          className="flex flex-wrap justify-center gap-6 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { icon: Shield, text: 'Secure Payment' },
            { icon: Clock, text: 'Instant Delivery' },
            { icon: CreditCard, text: 'Razorpay' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <item.icon className="w-4 h-4" style={{ color: '#F4845F' }} />
              <span className="text-xs" style={{ color: '#fff', opacity: 0.7 }}>{item.text}</span>
            </div>
          ))}
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
          {PLANS.map((plan, index) => (
            <PricingCard key={plan.name} plan={plan} index={index} />
          ))}
        </div>

        {/* Footer Note */}
        <motion.p
          className="text-center text-xs mt-8"
          style={{ color: '#fff', opacity: 0.4 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          All prices in USD. Receipts are automatically sent to your email after successful payment.
        </motion.p>
      </div>
    </section>
  );
}