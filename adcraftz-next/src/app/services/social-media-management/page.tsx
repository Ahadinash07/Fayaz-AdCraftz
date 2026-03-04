import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function SocialMediaServicePage() {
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
                Social Media Management – Build a Brand That Connects
              </h1>
              <Image
                src="https://images.unsplash.com/photo-1643503640904-75c1a2093570?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHNvY2lhbCUyMG1lZGlhfGVufDB8fDB8fHww"
                alt="Social Media Management"
                width={800}
                height={400}
                className="w-full h-64 object-cover rounded-lg mb-8"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p>
                Social media isn&apos;t just about posting, it&apos;s about connecting.
                Your audience wants authenticity, value, and consistency, and at Adcraftz, we make sure your brand delivers all three.
                We craft social strategies that blend creativity with clarity, helping your brand not only grow followers but also build relationships that matter.
                From strategy to content creation, community management to analytics, we handle it all so you can focus on running your business while we grow your presence.
              </p>

              <h2>Here&apos;s How We Make Your Brand Stand Out</h2>
              <ul>
                <li><strong>Social Strategy & Planning</strong> – We define your brand voice, audience, and goals, then design a strategy that aligns with your business objectives.</li>
                <li><strong>Content Creation & Design</strong> – Scroll-stopping visuals. Captivating captions. Stories that resonate. Every post is tailored to engage and inspire your audience.</li>
                <li><strong>Community Management</strong> – We keep your community active and engaged, responding to comments, handling DMs, and building meaningful relationships with your audience.</li>
                <li><strong>Platform Expertise</strong> – From Instagram and Facebook to LinkedIn, TikTok, and X, we know what works (and what doesn&apos;t) on each platform.</li>
                <li><strong>Analytics & Reporting</strong> – We track what matters: growth, engagement, reach, and conversions, so you always know how your social presence is performing.</li>
                <li><strong>Paid Social Support</strong> – Want to scale faster? Our team can integrate paid campaigns that complement your organic strategy for maximum reach and ROI.</li>
              </ul>

              <h2>Why Adcraftz?</h2>
              <p>
                Because we make social media strategic, not just aesthetic.
                We blend creativity, consistency, and data to help your brand grow authentically and stand out in the scroll.
              </p>
              <p>👉 Let&apos;s make your brand the one people love to follow, share, and remember.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
