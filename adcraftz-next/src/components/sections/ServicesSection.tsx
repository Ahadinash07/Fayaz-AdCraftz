import {
  Globe,
  Search,
  Share2,
  FileText,
  Target,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/ScrollReveal";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    icon: Globe,
    title: "Website Development & Maintenance – Your Digital Presence Starts Here",
    description:
      "Web development is the art and science of building websites that look amazing, work flawlessly, and keep users coming back. But it’s more than just code—it’s about crafting an immersive experience that reflects your brand’s voice, values, and purpose. Think of your website as your digital handshake with the world. A high-performing site doesn’t just exist—it works for you. It attracts leads, builds trust, engages users, and converts visitors into loyal customers. And that’s exactly what we do at Adcraftz.",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=250&fit=crop",
    slug: "web-development",
  },
  {
    icon: Search,
    title: "Search Engine Optimization (SEO) – Get Found. Stay Ahead.",
    description:
      "Your website might look great, but if no one can find it, it’s like having a billboard in the desert. That’s where SEO comes in. At Adcraftz, we turn your website into a magnet for organic traffic helping you rank higher, attract the right visitors, and convert them into loyal customers. We blend technical expertise, keyword strategy, and content optimization to make sure your brand dominates search results, not by chance, but by design.",
    image:
      "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=400&h=250&fit=crop",
    slug: "seo",
  },
  {
    icon: Share2,
    title: "Social Media Management – Build a Brand That Connects",
    description:
      "Social media isn’t just about posting, it’s about connecting. Your audience wants authenticity, value, and consistency, and at Adcraftz, we make sure your brand delivers all three. We craft social strategies that blend creativity with clarity, helping your brand not only grow followers but also build relationships that matter. From strategy to content creation, community management to analytics, we handle it all so you can focus on running your business while we grow your presence.",
    image:
      "https://images.unsplash.com/photo-1643503640904-75c1a2093570?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHNvY2lhbCUyMG1lZGlhfGVufDB8fDB8fHww",
    slug: "social-media-management",
  },
  {
    icon: FileText,
    title: "Content Management Services – Let’s Tell Your Story",
    description:
      "Struggling to Get Noticed Online? Let’s be real, if your content isn’t speaking to your audience, you’re invisible. No clicks, no leads, no conversions. That’s exactly where our Content Management Services make the difference. What Is Content Management, Really? It’s more than posting the occasional blog or writing a few website lines. True content management is a strategic process of planning, creating, optimizing, and distributing content that actually works—for your audience and for search engines.",
    image:
      "https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=400&h=250&fit=crop",
    slug: "content-management-services",
  },
  {
    icon: Target,
    title: "Performance Marketing – Turn Clicks Into Conversions",
    description:
      "Your audience is online every day, scrolling, searching, and engaging. The question is: are they finding you? At Adcraftz, we make sure they do. Performance marketing is all about results, real, measurable, and scalable. We don’t just run ads, we craft data-driven campaigns that bring in quality leads, boost conversions, and deliver an exceptional return on every dollar you invest. Think of it as fuel for your brand’s growth engine.",
    image:
      "https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=400&h=250&fit=crop",
    slug: "performance-marketing",
  },
  {
    icon: MapPin,
    title: "Local SEO – Unlock the Power of Local SEO That Actually Works",
    description:
      "Ready to Attract More Local Customers? Why Local SEO And Why It Matters Right Now Imagine this: A potential customer nearby pulls out their phone and searches 'best [your service] near me.' They’re not just browsing, they’re ready to buy, book, or stop by. Now here’s the million-dollar question: Will they find you or your competition? If your business isn’t showing up when it matters most, you’re not just missing traffic, you’re handing it directly to your competitors.",
    image:
      "https://images.unsplash.com/photo-1526948531399-320e7e40f0ca?w=400&h=250&fit=crop",
    slug: "local-seo",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-14 lg:py-18 bg-gradient-to-br from-primary/5 via-accent/3 to-teal/5">
      <div className="section-container">
        {/* Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          {/* <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary mb-6">
            Our Services
          </div> */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive Digital Solutions
          </h2>
          <p className="text-lg text-muted-foreground">
            We offer end-to-end digital marketing services designed to elevate
            your brand and drive measurable results.
          </p>
        </ScrollReveal>

        {/* Services Grid */}
        <StaggerContainer
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          staggerDelay={0.1}>
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <Link href={`/services/${service.slug}`}>
                <div className="group relative bg-card rounded-2xl border border-border card-hover overflow-hidden h-full flex flex-col cursor-pointer">
                  {/* Service Image */}
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={400}
                      height={250}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shadow-lg">
                        <service.icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-muted-foreground mb-4 line-clamp-3 flex-1">
                      {service.description}
                    </p>

                    {/* <div className="p-3 rounded-lg bg-primary/5 border border-primary/10 mb-4">
                      <p className="text-sm text-primary font-medium">
                        💡 {service.highlight}
                      </p>
                    </div> */}

                    <Button
                      variant="ghost"
                      className="p-0 text-primary">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
