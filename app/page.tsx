import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Zap,
  Search,
  BarChart3,
  RefreshCw,
  Shield,
  Globe,
  CheckCircle,
  ArrowRight,
  Star,
  TrendingUp,
  Eye,
  Cpu,
} from "lucide-react";
import Link from "next/link";

const INSTALL_URL = "https://apps.shopify.com/image-optimizer-3";

const features = [
  {
    icon: Cpu,
    title: "AI-Powered Alt Text",
    description:
      "Leverages OpenAI to automatically generate descriptive, keyword-rich alt text that search engines love and screen readers understand.",
    color: "from-indigo-500 to-purple-600",
  },
  {
    icon: Zap,
    title: "Bulk Editing",
    description:
      "Optimize hundreds of product images at once. Apply AI-generated alt text across your entire catalog in just a few clicks.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Search,
    title: "SEO Boost",
    description:
      "Improve search rankings with keyword-rich alt text that matches your brand voice, product names, and target search terms.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: BarChart3,
    title: "Performance Scoring",
    description:
      "Get detailed performance scores, Core Web Vitals monitoring, and page speed impact analysis for your store.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Globe,
    title: "Accessibility Ready",
    description:
      "Make your store ADA and WCAG compliant by ensuring every image has meaningful alt text for visually impaired shoppers.",
    color: "from-orange-500 to-amber-600",
  },
  {
    icon: RefreshCw,
    title: "Auto-Scheduling",
    description:
      "Set recurring optimization schedules so new product images are automatically optimized the moment they are uploaded.",
    color: "from-pink-500 to-rose-600",
  },
];

const steps = [
  {
    step: "01",
    title: "Install the App",
    description:
      "Add ALT AI Image Optimizer to your Shopify store from the App Store. Takes less than 60 seconds.",
  },
  {
    step: "02",
    title: "Connect Your Store",
    description:
      "Grant the app access to your product images. No technical setup required — it works instantly.",
  },
  {
    step: "03",
    title: "AI Generates Alt Text",
    description:
      "Our AI analyzes every image and generates accurate, SEO-optimized alt text automatically.",
  },
  {
    step: "04",
    title: "Rank Higher & Sell More",
    description:
      "Watch your organic search traffic grow as Google indexes your newly optimized images.",
  },
];

const stats = [
  { value: "10x", label: "Faster Than Manual", icon: Zap },
  { value: "100%", label: "Automated Process", icon: RefreshCw },
  { value: "↑ SEO", label: "Improved Rankings", icon: TrendingUp },
  { value: "ADA", label: "Accessibility Ready", icon: Eye },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="hero-gradient pt-32 pb-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full px-4 py-1.5 mb-6">
              <Star className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400" />
              <span className="text-indigo-300 text-xs font-medium">
                3-Day Free Trial &bull; No Credit Card Required
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              AI Image Optimization
              <br />
              <span className="gradient-text">Built for Shopify</span>
            </h1>

            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Automatically generate descriptive, keyword-rich alt text for every product image.
              Boost SEO rankings, improve accessibility, and grow organic traffic — all on autopilot.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={INSTALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all shadow-lg"
              >
                Install on Shopify
                <ArrowRight className="w-5 h-5" />
              </a>
              <Link
                href="/pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all"
              >
                View Pricing
              </Link>
            </div>

            <p className="mt-4 text-slate-500 text-sm">
              $30/month after 3-day free trial &bull; Cancel anytime
            </p>

            {/* App UI mockup */}
            <div className="mt-16 relative max-w-4xl mx-auto">
              <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-800">
                <div className="bg-slate-900 px-4 py-3 flex items-center gap-2 border-b border-slate-700">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-3 text-slate-500 text-xs">ALT AI Image Optimizer — Shopify Admin</span>
                </div>
                <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: "Images Optimized", value: "2,847", change: "+124 today", color: "text-indigo-400" },
                    { label: "SEO Score", value: "98/100", change: "+12 this week", color: "text-emerald-400" },
                    { label: "Page Speed", value: "A+", change: "Core Web Vitals: Pass", color: "text-purple-400" },
                  ].map((card) => (
                    <div key={card.label} className="bg-slate-700/50 rounded-xl p-4">
                      <p className="text-slate-400 text-xs mb-2">{card.label}</p>
                      <p className={`text-2xl font-bold ${card.color} mb-1`}>{card.value}</p>
                      <p className="text-slate-500 text-xs">{card.change}</p>
                    </div>
                  ))}
                </div>
                <div className="px-6 pb-6">
                  <div className="bg-slate-700/30 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300 text-sm font-medium">Recent Optimizations</span>
                      <span className="text-indigo-400 text-xs">View All</span>
                    </div>
                    {[
                      { img: "Blue Running Shoes", alt: "Blue running shoes with cushioned sole, ideal for marathon training", status: "Done" },
                      { img: "Leather Wallet", alt: "Premium brown leather bifold wallet with RFID blocking technology", status: "Done" },
                      { img: "Wireless Headphones", alt: "Black over-ear wireless headphones with noise cancellation feature", status: "Processing" },
                    ].map((item) => (
                      <div key={item.img} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-600 flex-shrink-0 flex items-center justify-center">
                          <Eye className="w-3.5 h-3.5 text-slate-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-slate-300 text-xs font-medium">{item.img}</p>
                          <p className="text-slate-500 text-xs truncate">{item.alt}</p>
                        </div>
                        <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${item.status === "Done" ? "bg-emerald-500/20 text-emerald-400" : "bg-yellow-500/20 text-yellow-400"}`}>
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <section className="bg-slate-900 border-y border-slate-800 py-10">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center text-center">
                  <stat.icon className="w-6 h-6 text-indigo-400 mb-2" />
                  <span className="text-3xl font-extrabold text-white">{stat.value}</span>
                  <span className="text-slate-400 text-sm mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="bg-slate-950 py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-white mb-4">
                Everything You Need to{" "}
                <span className="gradient-text">Dominate SEO</span>
              </h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                A complete image optimization suite powered by AI — built specifically for Shopify merchants.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 card-hover"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4`}>
                    <f.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="bg-slate-900 py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-white mb-4">
                Get Started in{" "}
                <span className="gradient-text">4 Simple Steps</span>
              </h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                No technical knowledge required. Be up and running in minutes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((s) => (
                <div key={s.step} className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center mb-4 text-white font-black text-xl shadow-lg">
                    {s.step}
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why alt text matters */}
        <section className="bg-slate-950 py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-extrabold text-white mb-6">
                  Why Image Alt Text{" "}
                  <span className="gradient-text">Matters for SEO</span>
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                  Google cannot see images — it reads alt text to understand what your images show.
                  Stores with optimized alt text rank significantly higher in Google Image Search,
                  driving free organic traffic directly to your products.
                </p>
                <ul className="space-y-4">
                  {[
                    "Google uses alt text to index and rank product images",
                    "Helps visually impaired shoppers navigate your store",
                    "Required for ADA compliance — avoid legal risk",
                    "Improves overall page relevance signals for SEO",
                    "Increases visibility in Google Shopping results",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <a
                    href={INSTALL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-xl transition-all"
                  >
                    Start Optimizing
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white font-semibold">SEO Impact Comparison</h4>
                  <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded-full">Before vs After</span>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">Before ALT AI</span>
                      <span className="text-red-400">23%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full">
                      <div className="h-2 rounded-full bg-red-500/60" style={{ width: "23%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">After ALT AI</span>
                      <span className="text-emerald-400">94%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full">
                      <div className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500" style={{ width: "94%" }} />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  {[
                    { label: "Images with Alt Text", before: "12%", after: "100%" },
                    { label: "Accessibility Score", before: "45", after: "98" },
                    { label: "Image Search Visibility", before: "Low", after: "High" },
                    { label: "Core Web Vitals", before: "Fail", after: "Pass" },
                  ].map((row) => (
                    <div key={row.label} className="bg-slate-800 rounded-xl p-3">
                      <p className="text-slate-500 text-xs mb-2">{row.label}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-red-400 text-xs line-through">{row.before}</span>
                        <ArrowRight className="w-3 h-3 text-slate-600" />
                        <span className="text-emerald-400 text-xs font-bold">{row.after}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing CTA */}
        <section className="bg-slate-900 py-24 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-extrabold text-white mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              One plan, everything included. Try free for 3 days — no credit card required.
            </p>
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
              <div className="text-5xl font-black mb-2">
                $30<span className="text-2xl font-normal">/mo</span>
              </div>
              <p className="text-indigo-200 mb-6">Billed monthly &bull; Cancel anytime</p>
              <ul className="text-left space-y-3 mb-8 max-w-xs mx-auto">
                {[
                  "Unlimited AI-generated alt text",
                  "Bulk image optimization",
                  "Core Web Vitals monitoring",
                  "Page speed analysis",
                  "Auto-scheduling & recurring updates",
                  "Priority support",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-indigo-300 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={INSTALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-indigo-600 font-bold px-8 py-3 rounded-xl hover:bg-indigo-50 transition-all shadow-lg"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </a>
              <p className="text-indigo-300/70 text-xs mt-3">3-day free trial, then $30/month</p>
            </div>
            <p className="mt-6">
              <Link href="/pricing" className="text-indigo-400 hover:text-indigo-300 text-sm underline underline-offset-2">
                See full pricing details &rarr;
              </Link>
            </p>
          </div>
        </section>

        {/* Final CTA */}
        <section className="hero-gradient py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-indigo-500/10 rounded-full blur-3xl" />
          </div>
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
              Ready to Rank Higher on Google?
            </h2>
            <p className="text-slate-300 text-xl mb-10">
              Automate your image SEO with AI. Start your free trial today.
            </p>
            <a
              href={INSTALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xl px-10 py-5 rounded-2xl transition-all shadow-2xl"
            >
              <Shield className="w-6 h-6" />
              Install ALT AI — Free Trial
            </a>
            <p className="mt-4 text-slate-500 text-sm">
              Available on the Shopify App Store &bull; By LEED SPHERE TECHNOLOGIES LTD
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
