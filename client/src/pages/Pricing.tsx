import { motion } from "framer-motion";
import PricingCard from "@/components/PricingCard";

export default function Pricing() {
  const pricingPlans = [
    {
      title: "Free Trial",
      price: "$0",
      period: "for 7 days",
      buttonText: "Start Free Trial",
      buttonVariant: "outline" as const,
      features: [
        { name: "3 script conversions", included: true },
        { name: "Basic storyboard styles", included: true },
        { name: "PDF export", included: true },
        { name: "Community support", included: true },
        { name: "No rough animations", included: false },
        { name: "No team collaboration", included: false },
      ]
    },
    {
      title: "Pro Plan",
      price: "$29",
      period: "per month",
      buttonText: "Start Pro Plan",
      buttonVariant: "accent" as const,
      isPopular: true,
      features: [
        { name: "Unlimited script conversions", included: true },
        { name: "All storyboard styles", included: true },
        { name: "Rough animations", included: true },
        { name: "PDF, GIF, MP4 export", included: true },
        { name: "Team collaboration (5 users)", included: true },
        { name: "Priority support", included: true },
      ]
    },
    {
      title: "Enterprise",
      price: "$99",
      period: "per month",
      buttonText: "Contact Sales",
      buttonVariant: "outline" as const,
      features: [
        { name: "Everything in Pro", included: true },
        { name: "Unlimited team members", included: true },
        { name: "Custom art styles", included: true },
        { name: "API access", included: true },
        { name: "White-label options", included: true },
        { name: "Dedicated support", included: true },
      ]
    }
  ];

  const comparisonFeatures = [
    { name: "Script Conversions per Month", free: "3", pro: "Unlimited", enterprise: "Unlimited" },
    { name: "Storyboard Styles", free: "Basic (3)", pro: "All (12)", enterprise: "All + Custom" },
    { name: "Rough Animations", free: "✗", pro: "✓", enterprise: "✓" },
    { name: "Export Formats", free: "PDF", pro: "PDF, GIF, MP4", enterprise: "All formats" },
    { name: "Team Collaboration", free: "✗", pro: "5 users", enterprise: "Unlimited" },
    { name: "API Access", free: "✗", pro: "✗", enterprise: "✓" },
    { name: "Support Level", free: "Community", pro: "Priority", enterprise: "Dedicated" },
  ];

  const faqs = [
    {
      question: "Can I change plans anytime?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately with prorated billing."
    },
    {
      question: "What script formats are supported?",
      answer: "We support all major screenplay formats including Final Draft, Fountain, PDF, and plain text."
    },
    {
      question: "Is there a limit on script length?",
      answer: "Free trial supports scripts up to 10 pages. Pro and Enterprise plans have no length limitations."
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 30-day money-back guarantee for all paid plans. No questions asked."
    }
  ];

  return (
    <div className="pt-16">
      <section className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-manrope font-bold text-4xl md:text-6xl mb-6 gradient-text">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the plan that fits your creative workflow and scale as you grow
            </p>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {pricingPlans.map((plan, index) => (
              <PricingCard
                key={plan.title}
                title={plan.title}
                price={plan.price}
                period={plan.period}
                features={plan.features}
                isPopular={plan.isPopular}
                buttonText={plan.buttonText}
                buttonVariant={plan.buttonVariant}
                delay={index + 1}
              />
            ))}
          </div>

          {/* Feature Comparison Table */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card rounded-xl p-8"
          >
            <h3 className="font-manrope font-bold text-2xl mb-8 text-center">Feature Comparison</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full" data-testid="pricing-comparison-table">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-4 font-semibold">Features</th>
                    <th className="text-center py-4 px-4 font-semibold">Free Trial</th>
                    <th className="text-center py-4 px-4 font-semibold">Pro Plan</th>
                    <th className="text-center py-4 px-4 font-semibold">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {comparisonFeatures.map((feature, index) => (
                    <tr key={feature.name}>
                      <td className="py-4 px-4">{feature.name}</td>
                      <td className="text-center py-4 px-4">{feature.free}</td>
                      <td className="text-center py-4 px-4">{feature.pro}</td>
                      <td className="text-center py-4 px-4">{feature.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* FAQ Section */}
          <div className="mt-20 ">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-manrope font-bold text-3xl mb-12 text-center"
            >
              Frequently Asked Questions
            </motion.h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              {faqs.map((faq, index) => (
                
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: (index + 5) * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass-card rounded-xl p-6"
                  data-testid={`faq-${index + 1}`}
                >
                  <h4 className="font-semibold text-lg mb-3">{faq.question}</h4>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
