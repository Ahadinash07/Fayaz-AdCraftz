import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function PerformanceMarketingServicePage() {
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

          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Performance Marketing – Turn Clicks Into Conversions
              </h1>
              <Image
                src="https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=400&h=250&fit=crop"
                alt="Performance Marketing"
                width={800}
                height={400}
                className="w-full h-64 object-cover rounded-lg mb-8"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p>
                Your audience is online every day, scrolling, searching, and engaging. The question is: are they finding you?
                At Adcraftz, we make sure they do.
                Performance marketing is all about results, real, measurable, and scalable. We don&apos;t just run ads, we craft data-driven campaigns that bring in quality leads, boost conversions, and deliver an exceptional return on every dollar you invest.
                Think of it as fuel for your brand&apos;s growth engine. Every click, impression, and conversion tells a story, and we use that data to make your next campaign even smarter.
              </p>

              <h2>Here&apos;s How We Drive Performance That Delivers</h2>
              <ul>
                <li><strong>Meta (Facebook & Instagram) Ads</strong> – We specialize in Meta Ads that go beyond boosting posts. From dynamic product ads to precise audience targeting, we create scroll-stopping campaigns that turn attention into action. Whether your goal is brand awareness, lead generation, or direct sales, we make it happen.</li>
                <li><strong>Data-Driven Strategy</strong> – Every campaign starts with insight. We analyze audience behavior, industry trends, and performance data to ensure every ad speaks to the right people at the right time.</li>
                <li><strong>A/B Testing & Optimization</strong> – We test creatives, audiences, and placements continuously, refining campaigns until they perform at their peak potential.</li>
                <li><strong>Retargeting & Funnel Building</strong> – Don&apos;t lose valuable traffic. We set up retargeting systems that re-engage users, nurture leads, and guide them smoothly from awareness to conversion.</li>
                <li><strong>Transparent Reporting</strong> – You&apos;ll always know what&apos;s working. We deliver clear, actionable reports that show ROI, performance trends, and next-step recommendations.</li>
              </ul>

              <h2>Why Adcraftz?</h2>
              <p>
                Because we don&apos;t guess, we optimize.
                Our team blends creative storytelling with precision analytics to deliver ad campaigns that grow your revenue, not just your reach.
              </p>
              <p>👉 Let&apos;s make your ad spend smarter, not larger.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
