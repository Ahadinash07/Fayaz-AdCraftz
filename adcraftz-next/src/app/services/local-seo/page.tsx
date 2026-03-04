import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function LocalSEOServicePage() {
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
                Ready to Attract More Local Customers? Let&apos;s Unlock the Power of Local SEO That Actually Works
              </h1>
              <Image
                src="https://images.unsplash.com/photo-1526948531399-320e7e40f0ca?w=400&h=250&fit=crop"
                alt="Local SEO"
                width={800}
                height={400}
                className="w-full h-64 object-cover rounded-lg mb-8"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <h2>Why Local SEO And Why It Matters Right Now</h2>
              <p>
                Imagine this: A potential customer nearby pulls out their phone and searches &quot;best [your service] near me.&quot;
                They&apos;re not just browsing, they&apos;re ready to buy, book, or stop by.
                Now here&apos;s the million-dollar question: Will they find you or your competition?
                If your business isn&apos;t showing up when it matters most, you&apos;re not just missing traffic, you&apos;re handing it directly to your competitors.
                Let&apos;s fix that. Let&apos;s put your business on the map—literally and digitally.
              </p>
              <p>
                Local SEO isn&apos;t just about being online it&apos;s about being seen at the right time, in the right place, by the people who matter most: your local customers.
                Whether you run a cozy café, a trusted dental clinic, a thriving salon, or a reliable home service business your neighborhood is searching for you. Local SEO makes sure they find you first.
              </p>

              <h2>What We Do at Adcraftz</h2>
              <p>
                We specialize in Local SEO strategies that help you dominate your area online and offline. From Google Maps to mobile searches, we position your business right where your customers are looking.
                Our local-focused services are built for brick-and-mortar brands, service-based businesses, and anyone ready to become the go-to in their community.
              </p>
              <p>Here&apos;s how we help you rise to the top:</p>
              <ul>
                <li>🔹 <strong>Custom Local SEO Plans</strong> – Tailored strategies built around your location, your industry, and your growth goals.</li>
                <li>🔹 <strong>Google Business Profile Optimization</strong> – We make sure your listing looks great, stays accurate, and turns views into visits.</li>
                <li>🔹 <strong>Local Website SEO</strong> – We optimize your site to rank higher for location-based searches that drive action.</li>
                <li>🔹 <strong>Local Search Marketing</strong> – Show up across local platforms and maps where decisions are being made.</li>
                <li>🔹 <strong>Citation Building</strong> – Get listed on trusted local directories to boost authority and visibility.</li>
                <li>🔹 <strong>Local Keyword Targeting</strong> – We use the search terms real people in your area are actually using.</li>
                <li>🔹 <strong>NAP Consistency</strong> – Your Name, Address, and Phone stay consistent across all platforms—no confusion, just trust.</li>
                <li>🔹 <strong>Map Pack Ranking</strong> – Get found in Google&apos;s coveted Local 3-Pack for more clicks, calls, and customers.</li>
                <li>🔹 <strong>Local SEO Audit</strong> – We review your entire local presence and fix what&apos;s holding you back.</li>
              </ul>

              <h2>Why Local SEO Matters</h2>
              <p>
                46% of all Google searches have local intent. That&apos;s nearly half of your potential customers looking for businesses like yours right now.
                With Local SEO done right, you don&apos;t just get seen you become the most trusted, visible, and chosen option in your area.
                With Adcraftz, you&apos;ll: ✔ Drive high-intent traffic from nearby customers, ✔ Boost footfall and local inquiries, ✔ Build a 5-star reputation online, ✔ Outrank your local competitors.
              </p>

              <p>Ready to Own Your Local Market? If your business serves a specific neighborhood, city, or region it&apos;s time to own that space online. Let&apos;s turn local searches into loyal customers. 👉 Let&apos;s grow your local visibility together.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
