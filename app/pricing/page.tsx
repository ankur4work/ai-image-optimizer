import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle, ArrowRight, Zap, Shield, Star, HelpCircle } from "lucide-react";

const INSTALL_URL = "https://apps.shopify.com/image-optimizer-3";

const included = [
  "Unlimited AI-generated alt text (OpenAI powered)",
  "Bulk image optimization across entire catalog",
  "Automated optimization for new product images",
  "Core Web Vitals monitoring & reporting",
  "Page speed impact analysis",
  "Performance scoring dashboard",
  "Recurring update scheduling",
  "Image size reporting",
  "Brand voice customization for alt text",
  "ADA & WCAG accessibility compliance",
  "Shopify Admin integration",
  "Priority email support",
];

const faqs = [
  {
    q: "Is there a free trial?",
    a: "Yes! You get a 3-day free trial with full access to all features. No credit card required to start. You are only billed after the trial ends.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Absolutely. You can cancel your subscription at any time directly from your Shopify admin. There are no cancellation fees or long-term contracts.",
  },
  {
    q: "How does billing work?",
    a: "You are billed $30 every 30 days through Shopify's billing system in USD. All billing is handled securely by Shopify.",
  },
  {
    q: "What happens to my alt text if I cancel?",
    a: "All alt text that has been applied to your images will remain in place. Cancelling only stops future optimization of new images.",
  },
  {
    q: "Does it work with all Shopify plans?",
    a: "Yes, ALT AI Image Optimizer works with all Shopify plans — Basic, Shopify, Advanced, and Shopify Plus.",
  },
  {
    q: "How many images can I optimize?",
    a: "The Basic plan includes unlimited image optimization. There are no per-image limits or caps on your catalog size.",
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-950">
        {/* Header */}
        <section className="hero-gradient pt-32 pb-16 px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full px-4 py-1.5 mb-6">
              <Star className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400" />
              <span className="text-indigo-300 text-xs font-medium">3-Day Free Trial</span>
            </div>
            <h1 className="text-5xl font-extrabold text-white mb-4">
              Simple, <span className="gradient-text">Transparent Pricing</span>
            </h1>
            <p className="text-slate-400 text-lg">
              One plan. Everything included. No hidden fees.
            </p>
          </div>
        </section>

        {/* Pricing card */}
        <section className="py-16 px-4">
          <div className="max-w-lg mx-auto">
            <div className="relative bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 shadow-2xl shadow-indigo-500/30">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-emerald-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                  MOST POPULAR
                </span>
              </div>

              <div className="text-center mb-8">
                <h2 className="text-white text-2xl font-bold mb-1">Basic Plan</h2>
                <p className="text-indigo-200 text-sm mb-4">Full access to every feature</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-white text-6xl font-black">$30</span>
                  <span className="text-indigo-200 text-xl mb-3">/month</span>
                </div>
                <p className="text-indigo-300/70 text-sm">Billed every 30 days in USD</p>
              </div>

              <ul className="space-y-3 mb-8">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-indigo-200 mt-0.5 flex-shrink-0" />
                    <span className="text-white text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href={INSTALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-white text-indigo-600 font-bold text-lg py-4 rounded-2xl hover:bg-indigo-50 transition-all shadow-lg"
              >
                Start 3-Day Free Trial
              </a>
              <p className="text-center text-indigo-300/70 text-xs mt-3">
                No credit card required to start
              </p>
            </div>

            {/* Trust signals */}
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[
                { icon: Shield, label: "Secure Billing", sub: "via Shopify" },
                { icon: Zap, label: "Instant Setup", sub: "60 seconds" },
                { icon: ArrowRight, label: "Cancel Anytime", sub: "No lock-in" },
              ].map((t) => (
                <div key={t.label} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                  <t.icon className="w-5 h-5 text-indigo-400 mx-auto mb-2" />
                  <p className="text-white text-xs font-semibold">{t.label}</p>
                  <p className="text-slate-500 text-xs">{t.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compare */}
        <section className="py-16 px-4 bg-slate-900">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-extrabold text-white text-center mb-2">
              Why Pay for ALT AI?
            </h2>
            <p className="text-slate-400 text-center mb-10">
              See how ALT AI compares to doing it manually.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left text-slate-400 py-3 pr-6 font-medium">Feature</th>
                    <th className="text-center text-slate-400 py-3 px-4 font-medium">Manual</th>
                    <th className="text-center text-white py-3 px-4 font-bold bg-indigo-600/20 rounded-t-lg">ALT AI</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Alt text for all images", "Hours of work", "✅ Automatic"],
                    ["New image optimization", "Manual each time", "✅ Auto-scheduled"],
                    ["Keyword-rich descriptions", "Guesswork", "✅ AI-generated"],
                    ["Bulk editing", "Not practical", "✅ One click"],
                    ["Performance monitoring", "Separate tools", "✅ Built-in"],
                    ["ADA compliance check", "Third-party audit", "✅ Included"],
                  ].map(([feature, manual, altai]) => (
                    <tr key={feature as string} className="border-b border-slate-800/50">
                      <td className="text-slate-300 py-3 pr-6">{feature}</td>
                      <td className="text-center text-slate-500 py-3 px-4">{manual}</td>
                      <td className="text-center text-emerald-400 py-3 px-4 bg-indigo-600/10 font-medium">{altai}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 px-4 bg-slate-950">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-extrabold text-white text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="hero-gradient py-20 px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-extrabold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-slate-300 text-lg mb-8">
              Try ALT AI free for 3 days. No credit card required.
            </p>
            <a
              href={INSTALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all shadow-lg"
            >
              Install on Shopify — Free Trial
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
