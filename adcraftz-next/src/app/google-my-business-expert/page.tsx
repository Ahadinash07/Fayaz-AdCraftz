"use client";

import { useState, useEffect } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  BadgeCheck,
  ShieldOff,
  Clock4,
  AlertTriangle,
  RefreshCw,
  MapPinOff,
  ThumbsUp,
  Zap,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/ScrollReveal";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const problemCards = [
  {
    icon: ShieldOff,
    title: "Business Not Verified",
    desc: "Your listing exists but Google won't rank it — customers search, your business never appears.",
    img: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=400&h=280&fit=crop",
    imgAlt: "Business not verified on Google",
  },
  {
    icon: Clock4,
    title: "Closed Temporarily",
    desc: "Your profile wrongly shows as closed — turning away real customers even when you're fully open.",
    img: "https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=400&h=280&fit=crop",
    imgAlt: "Closed temporarily sign",
  },
  {
    icon: AlertTriangle,
    title: "Suspended / Disabled",
    desc: "Google flagged your listing — it vanished from Maps and Search entirely.",
    img: "https://images.unsplash.com/photo-1555861496-0666c8981751?w=400&h=280&fit=crop",
    imgAlt: "Suspended Google listing",
  },
  {
    icon: RefreshCw,
    title: "Edits Not Updating",
    desc: "You made changes months ago but outdated info still shows — confusing your customers.",
    img: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=400&h=280&fit=crop",
    imgAlt: "Edits not updating on profile",
  },
];

const struggles = [
  { icon: ShieldOff,   text: "GMB suspension due to policy issues" },
  { icon: BadgeCheck,  text: "Google Business Profile verification delays" },
  { icon: Clock4,      text: 'Listings showing "Closed Temporarily" incorrectly' },
  { icon: MapPinOff,   text: "No visibility on Google Maps" },
];

const services = [
  {
    icon: ShieldOff,
    title: "GMB Suspension Fix Service",
    desc: "We diagnose the exact policy violation, gather evidence, and file a professional reinstatement appeal on your behalf.",
    tag: "Most Popular",
  },
  {
    icon: BadgeCheck,
    title: "Google Business Profile Verification Service (Postcard / Video)",
    desc: "We guide and handle the full verification process — postcard or video — so you don't wait weeks.",
    tag: "Fast Turnaround",
  },
  {
    icon: RefreshCw,
    title: "GMB Reinstatement Support",
    desc: "Comprehensive support to restore disabled profiles with proper documentation and follow-ups.",
    tag: null,
  },
  {
    icon: MapPinOff,
    title: "Google Maps Listing Optimization",
    desc: "Optimize your profile for maximum local visibility, reviews, and steady inbound lead generation.",
    tag: null,
  },
];

const whatWeDo = [
  { icon: ShieldOff,  text: "Fix Suspended Google Business Profiles" },
  { icon: BadgeCheck, text: "Complete GMB Verification Service" },
  { icon: Clock4,     text: 'Resolve "Closed Temporarily" Issues' },
  { icon: MapPinOff,  text: "Restore Missing Listings on Google Maps" },
  { icon: Zap,        text: "Optimize Your Profile for Visibility & Leads" },
];

const faqs = [
  {
    q: "Do you provide Google Business Profile services in Hyderabad?",
    a: "Yes, we specialize in helping Hyderabad businesses fix and verify their Google Business Profile listings.",
  },
  {
    q: "Can you fix suspended GMB listings?",
    a: "Yes, we offer professional GMB suspension fix services — including appeal writing, evidence collection, and follow-ups with Google.",
  },
  {
    q: "How long does verification take?",
    a: "Usually 3–7 days depending on the issue and the verification method chosen.",
  },
];

const issueOptions = [
  "Business Not Verified",
  "Closed Temporarily",
  "Suspended / Disabled",
  "Edits Not Updating",
  "Not Visible on Google Maps",
  "Not Sure / Multiple Issues",
  "Other",
];

const ctaBadges = [
  "Call Now",
  "WhatsApp Now",
  "Get Free Audit",
  "Expert Support",
  "Trusted by Businesses",
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function GoogleMyBusinessExpert() {
  const [openFaq, setOpenFaq]     = useState<number | null>(null);
  const [form, setForm]           = useState({ name: "", mobile: "", issue: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitted2, setSubmitted2] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = () => {
    if (!form.name || !form.mobile || !form.issue) return;
    setSubmitted(true);
  };

  const handleSubmit2 = () => {
    if (!form.name || !form.mobile || !form.issue) return;
    setSubmitted2(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Sticky Header with CTA */}
      {isSticky && (
        <div className="fixed top-20 left-0 right-0 z-40 bg-card border-b border-border shadow-soft animate-fade-in">
          <div className="container py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-destructive" />
                <span className="text-sm font-medium">
                  Google&apos;s new update is suspending 30% more listings this month. Secure yours today.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  className="gradient-bg text-primary-foreground gap-1"
                  onClick={() =>
                    document.getElementById("services-form")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Get Free Audit
                  <ArrowRight className="w-3 h-3" />
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-3 h-3" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="pt-32">

        {/* ═══════════════════════════════════════════════════
            SECTION 1 — HERO
        ═══════════════════════════════════════════════════ */}
        <section className="py-16 lg:py-28 relative overflow-hidden">
          <div className="absolute inset-0 gradient-bg-subtle opacity-50" />
          <div className="container relative z-10">
            <ScrollReveal className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary mb-6">
                <BadgeCheck className="w-4 h-4" />
                Google Business Profile Expert · Hyderabad
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Business Not{" "}
                <span className="gradient-text">Showing on Google?</span>
              </h1>

              <p className="text-lg text-muted-foreground mb-3 max-w-2xl mx-auto">
                If your business isn't showing on Google, the problem isn't your service —
                it's your listing.
              </p>
              <p className="text-base text-muted-foreground mb-3 max-w-2xl mx-auto">
                And trying to fix it yourself can be confusing, time-consuming, and often
                unsuccessful.
              </p>
              <p className="text-base font-semibold text-foreground mb-2 max-w-xl mx-auto">
                That's where we step in.
              </p>
              <p className="text-base text-muted-foreground max-w-xl mx-auto mb-4">
                We handle everything — from verification issues to suspended listings — and
                make sure your business is visible to customers again.
              </p>
              <div className="flex flex-col items-center gap-0.5 text-sm text-muted-foreground mb-10">
                <span>No guesswork.</span>
                <span>No back-and-forth.</span>
                <span className="font-semibold text-foreground mt-1">
                  Just a clear, done-for-you solution.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="h-12 px-8 gradient-bg text-primary-foreground gap-2"
                  onClick={() =>
                    document.getElementById("services-form")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Get Free Audit
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 gap-2" asChild>
                  <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Now
                  </a>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 2 — 4 PROBLEM CARDS (with images — from doc table)
        ═══════════════════════════════════════════════════ */}
        <section className="py-16 lg:py-20 bg-secondary/30">
          <div className="container">
            <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Which Issue Is{" "}
                <span className="gradient-text">Costing You Customers?</span>
              </h2>
              <p className="text-muted-foreground">
                These are the four most common Google Business Profile problems we solve every day.
              </p>
            </ScrollReveal>

            <StaggerContainer
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
              staggerDelay={0.1}
            >
              {problemCards.map((p) => {
                const Icon = p.icon;
                return (
                  <StaggerItem key={p.title}>
                    <div className="bg-card rounded-2xl overflow-hidden border border-border card-hover h-full flex flex-col">
                      {/* Image */}
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={p.img}
                          alt={p.imgAlt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-3 left-3">
                          <div className="w-9 h-9 rounded-lg bg-primary/90 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-primary-foreground" />
                          </div>
                        </div>
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="font-bold text-base mb-2">{p.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 3 — SOCIAL PROOF (Testimonials + Case Studies + Reviews)
        ═══════════════════════════════════════════════════ */}
        <section className="py-16 lg:py-20 bg-secondary/30">
          <div className="container">
            <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Trusted by <span className="gradient-text">Hyderabad Businesses</span>
              </h2>
              <p className="text-muted-foreground">
                Real results from real local businesses who were losing customers daily.
              </p>
            </ScrollReveal>

            {/* Testimonials */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <ScrollReveal>
                <div className="bg-card rounded-2xl p-6 border border-border shadow-soft-lg">
                  <div className="flex gap-1 mb-3">
                    {Array(5).fill(0).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 italic">
                    "Our listing was suspended for 2 weeks. These guys fixed it in 3 days. Now we&apos;re getting 10+ calls daily from Google Maps."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold text-sm">
                      SK
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Suresh Kumar</p>
                      <p className="text-xs text-muted-foreground">Restaurant Owner · Madhapur</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-card rounded-2xl p-6 border border-border shadow-soft-lg">
                  <div className="flex gap-1 mb-3">
                    {Array(5).fill(0).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 italic">
                    "Verification failed twice. They handled video verification process and we got verified in 5 days. Professional service!"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold text-sm">
                      AP
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Anjali Patel</p>
                      <p className="text-xs text-muted-foreground">Clinic Owner · Gachibowli</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-card rounded-2xl p-6 border border-border shadow-soft-lg">
                  <div className="flex gap-1 mb-3">
                    {Array(5).fill(0).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 italic">
                    "40% increase in calls after they optimized our GMB profile. We&apos;re now ranking #1 for our main keywords in Hyderabad."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold text-sm">
                      MR
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Mohammed Rizwan</p>
                      <p className="text-xs text-muted-foreground">Dental Clinic · Jubilee Hills</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Case Study Numbers */}
            <ScrollReveal className="mb-12">
              <div className="bg-card rounded-3xl p-8 border border-border shadow-soft-lg">
                <h3 className="text-xl font-bold text-center mb-8">Recent Success Stories</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { title: "Dental Clinic", result: "Restored in 48 hours", location: "Banjara Hills" },
                    { title: "Restaurant Chain", result: "40% more calls", location: "Hitec City" },
                    { title: "Retail Store", result: "Verified in 5 days", location: "Kukatpally" },
                    { title: "Service Center", result: "Ranking #1 locally", location: "Madhapur" },
                  ].map((item, idx) => (
                    <div key={idx} className="text-center">
                      <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-3">
                        <CheckCircle2 className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                      <p className="text-primary font-semibold text-sm mb-1">{item.result}</p>
                      <p className="text-xs text-muted-foreground">{item.location}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Google Review Widget */}
            <ScrollReveal>
              <div className="bg-card rounded-3xl p-8 border border-border shadow-soft-lg text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="flex gap-1">
                    {Array(5).fill(0).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="font-bold text-lg">4.9</span>
                  <span className="text-muted-foreground">(127 reviews)</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Excellent Google Reviews</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Hyderabad businesses trust us for fast, reliable GMB services
                </p>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://g.page/r/CWZ7X9X9X9X9/review" target="_blank" rel="noreferrer">
                    Read All Reviews
                  </a>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 4 — WHY US? (Differentiator with Ex-Google & Guarantee)
        ═══════════════════════════════════════════════════ */}
        <section className="py-16 lg:py-24">
          <div className="container">
            <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Why Choose <span className="gradient-text">Our GMB Experts</span>
              </h2>
              <p className="text-muted-foreground">
                Hyderabad has many agencies. Here's what makes us different.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <ScrollReveal>
                <div className="bg-card rounded-2xl p-6 border border-border card-hover h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <BadgeCheck className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Ex-Google Team Member</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Our lead strategist worked at Google for 3 years. We know exactly what triggers suspensions and how to avoid them.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-card rounded-2xl p-6 border border-border card-hover h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <ShieldOff className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">No Fix, No Fee Guarantee</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    If we can&apos;t restore your listing, you don&apos;t pay. Simple as that. 98% success rate speaks for itself.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-card rounded-2xl p-6 border border-border card-hover h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">24-Hour Response Time</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Get a response within 24 hours. Most issues resolved in 3-7 days. No endless waiting like Google support.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-card rounded-2xl p-6 border border-border card-hover h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Direct Hyderabad Support</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Local team you can call or visit. No outsourcing. Face-to-face meetings available for complex cases.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-card rounded-2xl p-6 border border-border card-hover h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <RefreshCw className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Free Follow-up Support</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We monitor your listing for 30 days after fix to ensure it stays stable. Free adjustments if needed.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-card rounded-2xl p-6 border border-border card-hover h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <ThumbsUp className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">500+ Hyderabad Businesses</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    From Madhapur startups to Jubilee Hills established businesses. We understand local market needs.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 5 — PROCESS MAP (1-2-3 Steps)
        ═══════════════════════════════════════════════════ */}
        <section className="py-16 lg:py-20 bg-secondary/30">
          <div className="container">
            <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Our Simple <span className="gradient-text">3-Step Process</span>
              </h2>
              <p className="text-muted-foreground">
                No complicated paperwork or endless back-and-forth. Just clear steps to get your business visible again.
              </p>
            </ScrollReveal>

            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8 relative">
                {/* Connection lines */}
                <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-border" />
                <div className="hidden md:block absolute top-12 left-1/2 right-1/4 h-0.5 bg-border" />

                <ScrollReveal>
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4 relative">
                      <span className="text-2xl font-bold text-primary-foreground">1</span>
                    </div>
                    <h3 className="font-bold text-lg mb-2">Free Audit</h3>
                    <p className="text-sm text-muted-foreground">
                      We analyze your current GMB status, identify the exact issue, and give you a clear action plan within 24 hours.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal>
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4 relative">
                      <span className="text-2xl font-bold text-primary-foreground">2</span>
                    </div>
                    <h3 className="font-bold text-lg mb-2">Policy Correction</h3>
                    <p className="text-sm text-muted-foreground">
                      We fix policy violations, prepare professional appeals, and handle all documentation required by Google.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal>
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4 relative">
                      <span className="text-2xl font-bold text-primary-foreground">3</span>
                    </div>
                    <h3 className="font-bold text-lg mb-2">Listing Live</h3>
                    <p className="text-sm text-muted-foreground">
                      Your business appears on Google Maps again. We optimize for maximum visibility and monitor for 30 days.
                    </p>
                  </div>
                </ScrollReveal>
              </div>

              <ScrollReveal className="text-center mt-12">
                <div className="bg-card rounded-2xl p-6 border border-border shadow-soft-lg max-w-md mx-auto">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <Clock4 className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Average Timeline: 3-7 Days</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    From audit to live listing. Faster than waiting for Google support (which can take weeks).
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 6 — YOUR GMB NOT SHOWING? 
            (struggles list + [Image: Missing listing vs competitor ranking])
        ═══════════════════════════════════════════════════ */}
        <section className="py-16 lg:py-24">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
              <ScrollReveal>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Your Google Business Profile{" "}
                  <span className="gradient-text">Not Showing?</span>
                </h2>
                <p className="text-muted-foreground mb-6">
                  If your Google Business Profile isn't showing, your customers can&apos;t find you — and your competitors are taking your business.
                </p>
                <p className="font-semibold text-base mb-5">Most businesses struggle with:</p>
                <ul className="space-y-4 mb-8">
                  {struggles.map((s) => {
                    const Icon = s.icon;
                    return (
                      <li key={s.text} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-destructive" />
                        </div>
                        <span className="text-sm text-muted-foreground leading-relaxed">
                          {s.text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="font-semibold text-foreground mb-6">
                  Don't let your business stay invisible.
                </p>
                <Button
                  className="gradient-bg text-primary-foreground gap-2"
                  size="lg"
                  onClick={() =>
                    document.getElementById("services-form")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Fix My Listing Now
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </ScrollReveal>

              {/* [Image: Missing listing vs competitor ranking] */}
              <ScrollReveal>
                <div className="relative rounded-3xl overflow-hidden border border-border shadow-soft-lg">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&h=480&fit=crop"
                    alt="Missing GMB listing vs competitor ranking on Google Maps"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-destructive/90 backdrop-blur-sm rounded-xl p-3 text-center">
                        <p className="text-white text-xs font-bold uppercase tracking-wide mb-1">
                          Your Business
                        </p>
                        <p className="text-white/80 text-xs">Missing · Invisible</p>
                      </div>
                      <div className="bg-primary/90 backdrop-blur-sm rounded-xl p-3 text-center">
                        <p className="text-white text-xs font-bold uppercase tracking-wide mb-1">
                          Your Competitor
                        </p>
                        <p className="text-white/80 text-xs">Ranking · Getting customers</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 4 — EXPERT SERVICES 
            ([Before vs After GMB listing] image + 4 services + CTA form)
        ═══════════════════════════════════════════════════ */}
        <section id="services-form" className="py-16 lg:py-24 bg-secondary/30">
          <div className="container">
            <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary mb-4">
                Expert Google Business Profile Services · Hyderabad
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Complete{" "}
                <span className="gradient-text">GMB Services</span>{" "}
                in Hyderabad
              </h2>
              <p className="text-muted-foreground">
                We provide complete Google Business Profile services in Hyderabad, helping
                businesses fix suspensions, complete verification, and restore visibility.
                Unlike trying to contact Google support, we handle everything for you.
              </p>
            </ScrollReveal>

            {/* [Before vs After GMB listing] image */}
            <ScrollReveal className="mb-12">
              <div className="relative rounded-3xl overflow-hidden border border-border shadow-soft-lg max-w-4xl mx-auto">
                <img
                  src="https://images.unsplash.com/photo-1529119368496-2dfda6ec2804?w=1200&h=420&fit=crop"
                  alt="Before vs After Google Business Profile listing optimization"
                  className="w-full h-56 sm:h-72 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/75" />
                <div className="absolute inset-0 flex items-center justify-around px-6 sm:px-14">
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-full bg-destructive/80 flex items-center justify-center mx-auto mb-3">
                      <ShieldOff className="w-7 h-7 text-white" />
                    </div>
                    <p className="text-white font-bold text-xl">BEFORE</p>
                    <p className="text-white/70 text-sm mt-1">Suspended · Invisible</p>
                    <p className="text-white/60 text-xs">No leads, losing business</p>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <ArrowRight className="w-8 h-8 text-primary" />
                    <p className="text-primary text-xs font-bold">3–7 Days</p>
                  </div>
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-full bg-primary/80 flex items-center justify-center mx-auto mb-3">
                      <BadgeCheck className="w-7 h-7 text-white" />
                    </div>
                    <p className="text-white font-bold text-xl">AFTER</p>
                    <p className="text-white/70 text-sm mt-1">Verified · Ranking</p>
                    <p className="text-white/60 text-xs">Customers finding you</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Services */}
            <StaggerContainer
              className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10"
              staggerDelay={0.1}
            >
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <StaggerItem key={s.title}>
                    <div className="relative bg-card rounded-2xl p-6 border border-border card-hover h-full">
                      {s.tag && (
                        <Badge className="absolute top-4 right-4 gradient-bg text-primary-foreground text-xs">
                          {s.tag}
                        </Badge>
                      )}
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-base mb-2">✔ {s.title}</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            <ScrollReveal className="text-center mb-12">
              <p className="text-muted-foreground">
                We specialize in resolving issues related to Google Business Profile quickly
                and effectively.
              </p>
            </ScrollReveal>

            {/* CTA Form — Name Mobile Issue Submit */}
            <ScrollReveal>
              <div className="max-w-lg mx-auto bg-card rounded-3xl border border-border p-8 sm:p-10 shadow-soft-lg">
                {!submitted ? (
                  <>
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold mb-1">
                        Get a <span className="gradient-text">Free Audit</span>
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Tell us your issue — we'll review and call you back within hours.
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Name</label>
                        <Input
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="h-11 bg-secondary/50"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Mobile</label>
                        <Input
                          placeholder="+91 9XXXXXXXXX"
                          type="tel"
                          value={form.mobile}
                          onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                          className="h-11 bg-secondary/50"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Issue</label>
                        <select
                          value={form.issue}
                          onChange={(e) => setForm({ ...form, issue: e.target.value })}
                          className="w-full h-11 rounded-md border border-input bg-secondary/50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring text-foreground"
                        >
                          <option value="">-- Select Issue --</option>
                          {issueOptions.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>
                      <Button
                        onClick={handleSubmit}
                        disabled={!form.name || !form.mobile || !form.issue}
                        className="w-full h-12 gradient-bg text-primary-foreground gap-2 mt-2"
                        size="lg"
                      >
                        Submit
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                      <div className="flex items-center justify-center gap-4 pt-1">
                        <a href="tel:+919999999999" className="flex items-center gap-1.5 text-xs text-primary hover:underline">
                          <Phone className="w-3 h-3" /> Call Now
                        </a>
                        <span className="text-muted-foreground text-xs">·</span>
                        <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-primary hover:underline">
                          <MessageCircle className="w-3 h-3" /> WhatsApp Now
                        </a>
                        <span className="text-muted-foreground text-xs">·</span>
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <ThumbsUp className="w-3 h-3" /> Free Audit
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle2 className="w-14 h-14 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">Request Received!</h3>
                    <p className="text-muted-foreground text-sm">
                      Thanks, <strong>{form.name}</strong>! We'll reach you at{" "}
                      <strong>{form.mobile}</strong> within a few hours.
                    </p>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 5 — WHAT WE DO (5 items + full-width banner image2)
        ═══════════════════════════════════════════════════ */}
        <section className="py-16 lg:py-24">
          <div className="container">
            <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                What <span className="gradient-text">We Do</span>
              </h2>
              <p className="text-muted-foreground">
                You focus on your business — we make sure your customers can find you.
              </p>
            </ScrollReveal>

            <StaggerContainer
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto mb-14"
              staggerDelay={0.08}
            >
              {whatWeDo.map((w) => {
                const Icon = w.icon;
                return (
                  <StaggerItem key={w.text}>
                    <div className="flex items-center gap-4 bg-card rounded-xl border border-border p-5 card-hover">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <p className="text-sm font-medium leading-snug">{w.text}</p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Banner image (image2 from docx) */}
            <ScrollReveal>
              <div className="relative rounded-3xl overflow-hidden border border-border shadow-soft-lg">
                <img
                  src="https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=1400&h=380&fit=crop"
                  alt="Google My Business expert services banner Hyderabad"
                  className="w-full h-44 sm:h-56 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                <div className="absolute inset-0 flex items-center px-8 sm:px-14">
                  <div className="max-w-lg">
                    <p className="text-white font-bold text-xl sm:text-2xl mb-2 leading-tight">
                      Trusted Google Business Profile Expert in Hyderabad
                    </p>
                    <p className="text-white/70 text-sm mb-5">
                      GMB Suspension &amp; Verification Service — Done for you, fast.
                    </p>
                    <Button
                      size="sm"
                      className="gradient-bg text-primary-foreground gap-2"
                      onClick={() =>
                        document.getElementById("services-form")?.scrollIntoView({ behavior: "smooth" })
                      }
                    >
                      Get Free Audit <ArrowRight className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 6 — FAQ
        ═══════════════════════════════════════════════════ */}
        <section className="py-16 lg:py-24 bg-secondary/30">
          <div className="container">
            <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Frequently Asked{" "}
                <span className="gradient-text">Questions</span>
              </h2>
              <p className="text-muted-foreground">
                Quick answers to the most common questions from Hyderabad business owners.
              </p>
            </ScrollReveal>

            <div className="max-w-2xl mx-auto space-y-3">
              {faqs.map((faq, idx) => (
                <ScrollReveal key={idx}>
                  <div className="bg-card rounded-xl border border-border overflow-hidden">
                    <button
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    >
                      <span className="font-semibold text-sm sm:text-base">{faq.q}</span>
                      {openFaq === idx ? (
                        <ChevronUp className="w-4 h-4 text-primary shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                      )}
                    </button>
                    {openFaq === idx && (
                      <div className="px-6 pb-5">
                        <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 7 — FINAL CTA (Name Mobile Issue Submit)
        ═══════════════════════════════════════════════════ */}
        <section className="py-16 lg:py-24">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto bg-card rounded-3xl border border-border shadow-soft-lg overflow-hidden">
                <div className="grid md:grid-cols-2">

                  {/* Left panel — image + callout badges */}
                  <div className="relative hidden md:block min-h-[420px]">
                    <img
                      src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=700&fit=crop"
                      alt="Get your business back on Google"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/20 bg-black/30" />
                    <div className="absolute bottom-6 left-4 right-4">
                      <div className="flex flex-wrap gap-2">
                        {ctaBadges.map((label) => (
                          <div
                            key={label}
                            className="inline-flex items-center gap-1.5 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full"
                          >
                            <CheckCircle2 className="w-3 h-3 text-primary" />
                            {label}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right panel — form */}
                  <div className="p-8 sm:p-10">
                    <h2 className="text-2xl font-bold mb-2">
                      Get Your Business{" "}
                      <span className="gradient-text">Back on Google</span>
                    </h2>
                    <p className="text-sm text-muted-foreground mb-6">
                      Stop losing customers due to GMB issues. Hire a Google Business Profile
                      expert in Hyderabad today.
                    </p>

                    {!submitted2 ? (
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Name</label>
                          <Input
                            placeholder="Your name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="h-11 bg-secondary/50"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Mobile</label>
                          <Input
                            placeholder="+91 9XXXXXXXXX"
                            type="tel"
                            value={form.mobile}
                            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                            className="h-11 bg-secondary/50"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1.5 block">Issue</label>
                          <select
                            value={form.issue}
                            onChange={(e) => setForm({ ...form, issue: e.target.value })}
                            className="w-full h-11 rounded-md border border-input bg-secondary/50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring text-foreground"
                          >
                            <option value="">-- Select Issue --</option>
                            {issueOptions.map((opt) => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                        </div>
                        <Button
                          onClick={handleSubmit2}
                          disabled={!form.name || !form.mobile || !form.issue}
                          className="w-full h-12 gradient-bg text-primary-foreground gap-2"
                          size="lg"
                        >
                          Submit
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                        <div className="flex items-center justify-center gap-3 pt-1">
                          <a href="tel:+919999999999" className="flex items-center gap-1.5 text-xs text-primary hover:underline">
                            <Phone className="w-3 h-3" /> Call Now
                          </a>
                          <span className="text-muted-foreground text-xs">·</span>
                          <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-primary hover:underline">
                            <MessageCircle className="w-3 h-3" /> WhatsApp Now
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
                        <h3 className="text-lg font-bold mb-2">Request Received!</h3>
                        <p className="text-sm text-muted-foreground">
                          We'll call <strong>{form.mobile}</strong> shortly.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}