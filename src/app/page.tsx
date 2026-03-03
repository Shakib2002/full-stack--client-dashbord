import Link from "next/link";
import {
  FileText,
  Zap,
  Shield,
  BarChart2,
  CheckCircle,
  ArrowRight,
  Star,
  Users,
  Clock,
  RefreshCcw,
  Pen,
  ChevronRight,
  Menu,
} from "lucide-react";

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Pen className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">ContentFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-gray-900 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-gray-900 transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-gray-900 transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-gray-900 transition-colors">Testimonials</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden sm:block text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors px-3 py-2">
              Sign in
            </Link>
            <Link href="/login" className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary-600 text-white text-sm font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
              Get Started <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 bg-white">
      {/* Background blobs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-100 rounded-full opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-24 w-72 h-72 bg-teal-50 rounded-full opacity-60 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-50 border border-primary-100 rounded-full text-primary-700 text-xs font-semibold uppercase tracking-widest mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-600 animate-pulse"></span>
          Trusted by 500+ content teams
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight tracking-tight max-w-4xl mx-auto">
          Premium Content,{" "}
          <span className="text-primary-600">Delivered</span> on Time.
        </h1>
        <p className="mt-6 text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
          ContentFlow is the client dashboard for scaling teams who need high-quality written content — managed, tracked, and delivered seamlessly.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/login" className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-600 text-white text-base font-semibold rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-200 hover:shadow-primary-300">
            Start your free trial <ArrowRight className="w-4 h-4" />
          </Link>
          <a href="#how-it-works" className="inline-flex items-center gap-2 px-7 py-3.5 border border-gray-200 bg-white text-gray-700 text-base font-semibold rounded-xl hover:bg-gray-50 transition-all">
            See how it works <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <p className="mt-5 text-sm text-gray-400">No credit card required • Cancel anytime</p>

        {/* Dashboard preview card */}
        <div className="mt-16 relative mx-auto max-w-5xl rounded-2xl border border-gray-200 shadow-2xl shadow-gray-200 overflow-hidden">
          <div className="h-8 bg-gray-100 border-b border-gray-200 flex items-center px-4 gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
            <div className="ml-4 flex-1 bg-white rounded border border-gray-200 h-4 max-w-xs text-xs text-gray-400 flex items-center px-2">app.contentflow.io/dashboard</div>
          </div>
          <div className="bg-gray-50 p-6 min-h-48 flex gap-4">
            <div className="w-44 bg-white rounded-xl border border-gray-200 p-4 flex flex-col gap-3 shadow-sm">
              <div className="w-20 h-2.5 bg-gray-200 rounded-full"></div>
              <div className="flex flex-col gap-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className={`h-8 rounded-lg flex items-center px-2 gap-2 ${i === 1 ? 'bg-primary-50 border border-primary-100' : ''}`}>
                    <div className={`w-3 h-3 rounded ${i === 1 ? 'bg-primary-400' : 'bg-gray-200'}`}></div>
                    <div className={`h-2 rounded-full flex-1 ${i === 1 ? 'bg-primary-200' : 'bg-gray-200'}`}></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-4">
              <div className="grid grid-cols-4 gap-3">
                {['Total Orders', 'In Progress', 'Completed', 'Pending'].map((label, i) => (
                  <div key={label} className="bg-white rounded-xl border border-gray-200 p-3 shadow-sm">
                    <div className="text-xs text-gray-400 mb-1">{label}</div>
                    <div className={`text-xl font-bold ${i === 0 ? 'text-gray-900' : i === 1 ? 'text-primary-600' : i === 2 ? 'text-green-600' : 'text-orange-500'}`}>
                      {['24', '6', '15', '3'][i]}
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex-1 p-3">
                <div className="w-24 h-2.5 bg-gray-200 rounded-full mb-3"></div>
                <div className="space-y-2">
                  {['Blog Article', 'Product Desc', 'Whitepaper', 'Email Campaign'].map((item, i) => (
                    <div key={item} className="flex items-center gap-3 py-1.5 border-b border-gray-50">
                      <div className="w-24 h-2 bg-gray-200 rounded-full flex-1"></div>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${['bg-blue-100 text-blue-700', 'bg-primary-100 text-primary-700', 'bg-green-100 text-green-700', 'bg-orange-100 text-orange-700'][i]
                        }`}>
                        {['In Progress', 'Review', 'Completed', 'Pending'][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Social Proof Bar ─────────────────────────────────────────────────────────
function SocialProof() {
  const logos = ["Acme Corp", "Sphere Inc", "NovaTech", "PulseMedia", "GrowthCo", "Waverly"];
  return (
    <section className="py-12 border-y border-gray-100 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-8">Trusted by leading companies worldwide</p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {logos.map((name) => (
            <span key={name} className="text-gray-400 font-bold text-lg tracking-tight">{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────
function Features() {
  const features = [
    {
      icon: FileText,
      title: "Seamless Order Management",
      description: "Create, track, and manage all your content orders in one beautiful dashboard. Filter by status, search by title, and never lose track of a deadline.",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: Zap,
      title: "Expedited Turnaround",
      description: "Need content fast? Choose our expedited option and get your content in 2-3 business days. Quality never suffers — speed and excellence go hand in hand.",
      color: "bg-primary-50 text-primary-600",
    },
    {
      icon: Shield,
      title: "Built-in Revisions",
      description: "Not 100% satisfied? Every order includes revision requests tracked directly in your dashboard. Your satisfaction is our commitment.",
      color: "bg-purple-50 text-purple-600",
    },
    {
      icon: BarChart2,
      title: "Performance Analytics",
      description: "Gain insights into your content pipeline. Understand spending, track order velocity, and plan your content calendar with confidence.",
      color: "bg-orange-50 text-orange-600",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Invite your marketing team, assign roles, and collaborate without friction. Everyone stays aligned with a shared, centralized view.",
      color: "bg-pink-50 text-pink-600",
    },
    {
      icon: RefreshCcw,
      title: "Automated Workflows",
      description: "Automate status updates, delivery notifications, and billing — so you spend less time on logistics and more time publishing great content.",
      color: "bg-green-50 text-green-600",
    },
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 mb-3">Features</p>
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Everything you need to scale content</h2>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
            From ordering to delivery, ContentFlow handles the entire lifecycle of your content with professional-grade tools.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(({ icon: Icon, title, description, color }) => (
            <div key={title} className="group p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all bg-white">
              <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center mb-4`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Create your order",
      description: "Use our intuitive multi-step form to specify your content type, word count, target audience, keywords, and any style requirements.",
    },
    {
      step: "02",
      title: "We write & review",
      description: "Our expert writers craft your content, then our editorial team reviews it for quality, SEO, and brand voice alignment.",
    },
    {
      step: "03",
      title: "Review & approve",
      description: "You review the delivered content directly in your dashboard. Request revisions with one click or download it immediately.",
    },
    {
      step: "04",
      title: "Publish & grow",
      description: "Ship your polished content and watch it drive results. Track your content investment over time with built-in analytics.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 mb-3">Process</p>
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">How ContentFlow works</h2>
          <p className="mt-4 text-xl text-gray-500 max-w-xl mx-auto">
            From briefing to publishing in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map(({ step, title, description }, idx) => (
            <div key={step} className="relative">
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gray-200 z-0" style={{ width: 'calc(100% - 48px)', left: '48px' }} />
              )}
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-primary-600 flex items-center justify-center text-white font-extrabold text-lg mb-5 shadow-lg shadow-primary-200">
                  {step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────
function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$99",
      period: "/month",
      description: "Great for small teams publishing 4-8 pieces per month.",
      highlight: false,
      features: [
        "Up to 8 orders/month",
        "Blog articles & social copy",
        "Standard 5-7 day turnaround",
        "1 revision per order",
        "Email support",
      ],
    },
    {
      name: "Growth",
      price: "$249",
      period: "/month",
      description: "Perfect for scaling brands with a consistent content calendar.",
      highlight: true,
      features: [
        "Up to 25 orders/month",
        "All content types",
        "Expedited 2-3 day option",
        "Unlimited revisions",
        "Dedicated account manager",
        "Team seats (up to 5)",
        "Priority support",
      ],
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For agencies and large organizations with high-volume needs.",
      highlight: false,
      features: [
        "Unlimited orders",
        "White-label portal",
        "Custom SLA",
        "API access",
        "Unlimited team seats",
        "Dedicated writers",
        "24/7 support",
      ],
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 mb-3">Pricing</p>
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Simple, transparent pricing</h2>
          <p className="mt-4 text-xl text-gray-500 max-w-xl mx-auto">
            No hidden fees. No surprises. Scale up or down as your needs change.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map(({ name, price, period, description, highlight, features }) => (
            <div key={name} className={`rounded-2xl border p-8 ${highlight
              ? 'bg-primary-600 border-primary-600 text-white shadow-2xl shadow-primary-200 scale-105'
              : 'bg-white border-gray-200'
              }`}>
              <div className="mb-6">
                <h3 className={`text-lg font-bold mb-1 ${highlight ? 'text-white' : 'text-gray-900'}`}>{name}</h3>
                <p className={`text-sm mb-4 ${highlight ? 'text-primary-100' : 'text-gray-500'}`}>{description}</p>
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl font-extrabold ${highlight ? 'text-white' : 'text-gray-900'}`}>{price}</span>
                  <span className={`text-sm ${highlight ? 'text-primary-200' : 'text-gray-400'}`}>{period}</span>
                </div>
              </div>

              <Link href="/login" className={`block w-full text-center py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors mb-8 ${highlight
                ? 'bg-white text-primary-700 hover:bg-primary-50'
                : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}>
                {name === "Enterprise" ? "Contact sales" : "Get started free"}
              </Link>

              <ul className="space-y-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${highlight ? 'text-primary-200' : 'text-primary-600'}`} />
                    <span className={`text-sm ${highlight ? 'text-primary-100' : 'text-gray-600'}`}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Head of Content, Sphere Inc.",
      content: "ContentFlow transformed how we manage our content pipeline. We went from tracking orders in spreadsheets to having everything organized in one place. The expedited turnaround has been a lifesaver for our campaigns.",
      rating: 5,
      initials: "SC",
      color: "bg-primary-100 text-primary-700",
    },
    {
      name: "Marcus Williams",
      role: "Marketing Director, GrowthCo",
      content: "The quality of writing is exceptional and the dashboard is so intuitive. My whole team uses it now. The revision process is seamless — I just leave a comment and the team gets it done.",
      rating: 5,
      initials: "MW",
      color: "bg-orange-100 text-orange-700",
    },
    {
      name: "Priya Kapoor",
      role: "Founder, Waverly Media",
      content: "I've tried 3 other content platforms and nothing comes close. The combination of quality writers, a polished client dashboard, and fair pricing makes ContentFlow the obvious choice for any serious brand.",
      rating: 5,
      initials: "PK",
      color: "bg-purple-100 text-purple-700",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 mb-3">Testimonials</p>
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Loved by content teams</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(({ name, role, content, rating, initials, color }) => (
            <div key={name} className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex gap-0.5 mb-4">
                {[...Array(rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">&ldquo;{content}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${color}`}>
                  {initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{name}</p>
                  <p className="text-xs text-gray-400">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────
function Stats() {
  const stats = [
    { label: "Content pieces delivered", value: "250K+" },
    { label: "Active clients", value: "500+" },
    { label: "Average turnaround", value: "3.2 days" },
    { label: "Client satisfaction", value: "98.7%" },
  ];

  return (
    <section className="py-16 bg-primary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map(({ label, value }) => (
            <div key={label}>
              <div className="text-4xl font-extrabold text-white mb-1">{value}</div>
              <div className="text-primary-200 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl px-8 py-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-primary-500 opacity-10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-500 opacity-10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full text-white text-xs font-semibold uppercase tracking-widest mb-6">
              <Clock className="w-3.5 h-3.5" /> Limited time — first order free
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Ready to scale your content?
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
              Join 500+ content teams who ship better content, faster. Start your free trial today — no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/login" className="inline-flex items-center gap-2 px-8 py-4 bg-primary-500 text-white text-base font-semibold rounded-xl hover:bg-primary-400 transition-colors shadow-lg">
                Start free trial <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="#pricing" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white text-base font-semibold rounded-xl hover:bg-white/20 transition-colors">
                View pricing
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const links = {
    Product: ["Features", "Pricing", "Changelog", "Roadmap"],
    Company: ["About", "Blog", "Careers", "Press"],
    Support: ["Documentation", "Help Center", "API Reference", "Status"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  };

  return (
    <footer className="bg-gray-900 text-gray-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
                <Pen className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-white font-bold text-lg tracking-tight">ContentFlow</span>
            </div>
            <p className="text-sm leading-relaxed">The modern client dashboard for content writing businesses.</p>
          </div>
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white text-sm font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">© {new Date().getFullYear()} ContentFlow. All rights reserved.</p>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <Stats />
      <Pricing />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
