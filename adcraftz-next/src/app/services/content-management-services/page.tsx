import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ContentManagementServicePage() {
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
                Content Management Services – Let&apos;s Tell Your Story
              </h1>
              <Image
                src="https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=400&h=250&fit=crop"
                alt="Content Management Services"
                width={800}
                height={400}
                className="w-full h-64 object-cover rounded-lg mb-8"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p>
                Struggling to Get Noticed Online? Let&apos;s be real, if your content isn&apos;t speaking to your audience, you&apos;re invisible. No clicks, no leads, no conversions.
                That&apos;s exactly where our Content Management Services make the difference.
              </p>

              <h2>What Is Content Management, Really?</h2>
              <p>
                It&apos;s more than posting the occasional blog or writing a few website lines.
                True content management is a strategic process of planning, creating, optimizing, and distributing content that actually works—for your audience and for search engines.
                From storytelling to SEO, every piece of content should have one purpose:
                👉 To attract, engage, and convert.
                That&apos;s our mission, and we do it exceptionally well.
              </p>

              <h2>So… What Do We Do?</h2>
              <p>
                We don&apos;t just write, we build your brand&apos;s voice, define your messaging, and deliver content that positions you as an authority. Our agency acts as your full-stack content team, delivering consistent, high-quality work that aligns with your goals.
              </p>
              <p>Here&apos;s what we offer:</p>
              <ul>
                <li>✅ <strong>Content Creation:</strong> From concept to completion. We craft powerful, purpose-driven content that fuels your marketing and elevates your brand.</li>
                <li>✅ <strong>Blog Writing</strong> Well-researched, SEO-optimized, and genuinely helpful blog content that both Google and your readers will love.</li>
                <li>✅ <strong>Website Content Management</strong> Your website is your digital storefront. We make sure it stays fresh, relevant, and conversion-focused.</li>
                <li>✅ <strong>Copywriting</strong> We write with clarity and purpose—no fluff, no filler. Just compelling copy that sells without sounding salesy.</li>
                <li>✅ <strong>Content Strategy Services</strong> Content without strategy is just noise. We develop data-backed content plans that align with your business goals and audience behavior.</li>
                <li>✅ <strong>SEO Content Writing</strong> Strategically written to target high-intent keywords, improve rankings, and drive organic traffic.</li>
                <li>✅ <strong>Content Curation Services</strong> Not every brand needs to reinvent the wheel. We help you curate and repurpose content across all channels while keeping your messaging consistent.</li>
                <li>✅ <strong>Content Optimization Services</strong> Already have content? Let us fine-tune it for better performance. We optimize for SEO, readability, conversions, and engagement.</li>
              </ul>

              <h2>Why Choose Us?</h2>
              <p>
                Because content is the heart of your online presence.
                It&apos;s how you tell your story, share your value, build trust, and connect with your ideal audience. And when done right, it works around the clock to support your business goals.
                At Adcraftz, we create content that&apos;s not just pretty; it performs.
                We blend:
                SEO expertise to boost visibility
                Creative storytelling to engage your audience
                Conversion-focused techniques to turn visitors into customers
                Whether it&apos;s blog posts, website pages, email sequences, ad copy, or social media content. we do it all, and we do it with clarity, creativity, and purpose.
              </p>

              <h2>Why It Matters</h2>
              <p>Let&apos;s talk about results—not just content.</p>
              <ul>
                <li>✅ Great content builds trust and authority</li>
                <li>✅ It boosts your search engine rankings</li>
                <li>✅ It drives qualified traffic to your website</li>
                <li>✅ It improves conversion rates across the board</li>
              </ul>
              <p>In short: quality content is the difference between blending in and standing out in today&apos;s crowded digital space.</p>
              <p>And in a digital landscape that changes by the day, you need a content partner that&apos;s not just reactive—but proactive.</p>
              <p>Ready to Stop Blending In and Start Standing Out? Whether you&apos;re a startup looking to define your brand voice or an enterprise aiming to scale your content output, we&apos;ve got you covered.</p>
              <p>📞 Let&apos;s talk strategy. 📈 Let&apos;s create content that drives real results. ✅ Let&apos;s build your authority and audience—one piece of high-impact content at a time.</p>
              <p>Click below to start the conversation. One click could change everything.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
