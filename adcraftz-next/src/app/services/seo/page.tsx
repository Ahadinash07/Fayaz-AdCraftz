import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search, Target, FileText, Zap, Link as LinkIcon, BarChart3, Phone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/ScrollReveal";

const benefits = [
  {
    icon: Search,
    title: "Comprehensive Website Audit",
    description: "We start by uncovering what's holding your site back: technical issues, slow load times, or missing opportunities.",
  },
  {
    icon: Target,
    title: "Keyword Research & Strategy",
    description: "We identify high-value keywords your audience actually searches for—and build content strategies that capture that demand.",
  },
  {
    icon: FileText,
    title: "Content That Converts",
    description: "We don't just optimize for bots—we write for humans. Engaging, keyword-rich content that informs, ranks, and drives action.",
  },
  {
    icon: Zap,
    title: "Technical SEO",
    description: "We ensure your site architecture, mobile performance, and indexability are optimized for smooth crawling and top-tier performance.",
  },
  {
    icon: LinkIcon,
    title: "Link Building & Authority Growth",
    description: "We help you earn trust signals that boost your visibility through ethical, high-quality backlink strategies.",
  },
  {
    icon: BarChart3,
    title: "Performance Tracking & Reporting",
    description: "SEO is never 'done.' We monitor progress, measure results, and continuously refine your strategy to stay ahead of competitors.",
  },
];

export default function SEOServicePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-24">
        <div className="section-container max-w-4xl">
          <Link href="/#services">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Services
            </Button>
          </Link>

          <div className="space-y-16">
            <ScrollReveal className="text-center">
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Search Engine Optimization (SEO) – Get Found. Stay Ahead.
              </h1>
              <Image
                src="https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=800&h=400&fit=crop"
                alt="SEO Service"
                width={800}
                height={400}
                className="w-full h-64 object-cover rounded-lg mb-8"
              />
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Your website might look great, but if no one can find it, it&apos;s like having a billboard in the desert.
                That&apos;s where SEO comes in. At Adcraftz, we turn your website into a magnet for organic traffic helping you rank higher, attract the right visitors, and convert them into loyal customers.
                We blend technical expertise, keyword strategy, and content optimization to make sure your brand dominates search results, not by chance, but by design.
              </p>
            </ScrollReveal>

            <ScrollReveal>
              <div className="prose prose-lg max-w-none">
                <h2>Our SEO Approach</h2>
                <p>
                  Our comprehensive SEO strategy covers every aspect of search engine optimization to ensure your website not only ranks higher but also delivers measurable results.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={benefit.title} className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="bg-gradient-to-br from-primary/5 via-accent/3 to-teal/5 rounded-2xl p-8 text-center">
                <h2 className="text-2xl font-bold mb-4">Ready to Boost Your SEO Rankings?</h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Let&apos;s work together to optimize your website and drive more organic traffic. Our team of SEO experts is ready to help you achieve your goals.
                </p>
                <Button asChild size="lg">
                  <Link href="/#contact">
                    <Phone className="w-4 h-4 mr-2" />
                    Get Started Today
                  </Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
