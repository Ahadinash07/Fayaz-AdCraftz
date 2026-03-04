import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function WebDevelopmentServicePage() {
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
                Your Website Can Do More—Here&apos;s How Adcraftz Makes It Happen
              </h1>
              <Image
                src="https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=250&fit=crop"
                alt="Web Development"
                width={800}
                height={400}
                className="w-full h-64 object-cover rounded-lg mb-8"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p>
                Web development is the art and science of building websites that look amazing, work flawlessly, and keep users coming back. But it&apos;s more than just code—it&apos;s about crafting an immersive experience that reflects your brand&apos;s voice, values, and purpose.
                Think of your website as your digital handshake with the world. A high-performing site doesn&apos;t just exist—it works for you. It attracts leads, builds trust, engages users, and converts visitors into loyal customers.
                And that&apos;s exactly what we do at Adcraftz.
              </p>

              <h2>So, What Do We Do?</h2>
              <p>
                We deliver professional web development services tailored to meet your goals—whether you&apos;re launching a new business, revamping an outdated website, or building a robust e-commerce platform.
                From strategy and design to development, testing, and maintenance—we&apos;re with you every step of the way.
              </p>

              <h3>Website Development & Maintenance – Your Digital Presence Starts Here</h3>
              <p>
                Your website is your digital storefront—where first impressions are made and trust begins. That&apos;s why we build visually striking, responsive, and user-focused websites that reflect your brand identity while delivering peak performance.
                But we don&apos;t stop there. Our ongoing website maintenance ensures your site stays: Secure, Up-to-date, Fast, Fully functional.
                From content updates and plugin management to optimization and bug fixes—we keep your site running like a well-oiled machine.
              </p>

              <h2>Here&apos;s How We Make Digital Magic Happen</h2>
              <ul>
                <li><strong>Custom Web Development</strong> – Tailored from the ground up to match your brand, meet your goals, and exceed user expectations.</li>
                <li><strong>Responsive Design</strong> – Your site will look and function perfectly on desktops, tablets, and smartphones.</li>
                <li><strong>E-Commerce Development</strong> – From product pages to secure checkout, we build high-converting online stores with platforms like Shopify, WooCommerce, and custom solutions.</li>
                <li><strong>CMS Integration</strong> – Need control of your content? We integrate systems like WordPress, Shopify, and Drupal for effortless management.</li>
                <li><strong>Website Redesign & Support</strong> – Is your current site underperforming? We&apos;ll revamp it with modern design, faster load times, and a better user experience.</li>
                <li><strong>SEO-Friendly Code</strong> – We build with clean, optimized code structures that help your site rank and get discovered by the right people.</li>
              </ul>

              <h2>Why Choose Us?</h2>
              <p>
                We&apos;re not just developers—we&apos;re digital experience architects. We understand your website isn&apos;t just a tool—it&apos;s your most important marketing asset and often your customer&apos;s first interaction with your brand.
                With Adcraftz, you get: A collaborative partner who listens and delivers, A high-performing site built for growth and user satisfaction, Long-term support to ensure your site evolves with your business.
              </p>

              <h3>Your Website Isn&apos;t Just a Brochure—It&apos;s a 24/7 Sales Engine</h3>
              <p>
                Let&apos;s make sure it doesn&apos;t just look good—but performs powerfully.
                We blend creativity, strategy, and cutting-edge technology to create websites that deliver results—more traffic, more engagement, more conversions.
              </p>
              <p>Ready to Stand Out? Whether you&apos;re starting from scratch or leveling up your digital presence, we&apos;re here to build a website that impresses, engages, and converts. 👉 Your next-level website starts with a conversation—let&apos;s talk.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
