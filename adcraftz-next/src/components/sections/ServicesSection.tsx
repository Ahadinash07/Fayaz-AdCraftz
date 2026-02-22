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

const services = [
  {
    icon: Globe,
    title:
      "Website Development & Maintenance – Your Digital Presence Starts Here",
    description:
      "Your website is your digital storefront. It’s where first impressions are made, trust is built, and conversions happen. We create visually stunning, responsive, and user-friendly websites that are tailored to your brand’s identity. But we don’t stop there. Our website maintenance services ensure your site stays updated, secure, and high-performing. From regular content updates and performance monitoring to enhancing speed and fixing technical issues – we keep your website in top shape.Why It Matters: Your audience judges your brand within seconds of landing on your website. Let’s make sure it’s a memorable experience.",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=250&fit=crop",
  },
  {
    icon: Search,
    title: "SEO (Search Engine Optimization) – Rank Higher, Reach Farther",
    description:
      "What good is a website if no one can find it? Our SEO services are all about putting your brand in front of the right audience. Through a powerful combination of on-page optimization, off-page strategies, technical SEO, and local SEO, we boost your website’s  visibility and credibility.We dig deep into keyword research, enhance your website’s structure, and build high-quality backlinks to improve your search rankings. And for businesses targeting local customers, our local SEO solutions make sure you dominate local search results, attract foot traffic, and convert clicks into customers. Why It Matters: 93% of online experiences begin with a search engine. Let’s make sure you’re on top.",
    image:
      "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=400&h=250&fit=crop",
  },
  {
    icon: Share2,
    title: "Social Media Management – Building Your Brand’s Voice",
    description:
      "Your audience is on social media. Are you? We craft engaging social media strategies that not only boost your presence but build genuine connections with your audience. Whether it’s Facebook, Instagram, or LinkedIn – we ensure your brand is consistent, relatable, and engaging. From content creation and scheduling to audience engagement and paid advertising, we handle it all. Our strategies are data-driven, creative, and customized to amplify your reach, engagement, and conversions. Why It Matters: Social media isn’t just about likes and shares. It’s about creating meaningful interactions that convert into loyal customers.",
    image:
      "https://images.unsplash.com/photo-1643503640904-75c1a2093570?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHNvY2lhbCUyMG1lZGlhfGVufDB8fDB8fHww",
  },
  {
    icon: FileText,
    title: "Content Management – Let’s Tell Your Story",
    description:
      "Content is the heart of your online presence. It’s how you communicate your brand’s message, showcase your expertise, and engage your audience. We create high-quality, SEO-optimized content that speaks to your audience and drives them to take action. From blogs and website content to social media posts and ad copy, we deliver content that is relevant, persuasive, and valuable. Our content management approach ensures your brand stays fresh, authoritative, and engaging.",
    image:
      "https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=400&h=250&fit=crop",
  },
  {
    icon: Target,
    title: "Paid Advertising (PPC & Social Ads) – Reach Your Audience Faster",
    description:
      "Sometimes, organic reach isn’t enough. That’s where our paid advertising expertise comes in. Whether it’s Google Ads, Facebook Ads, Instagram Ads, or LinkedIn Ads, we create campaigns that drive immediate traffic, leads, and conversions. We optimize every aspect of your ad campaigns – from keyword research and creative development to targeting and remarketing. With a strategic approach to PPC and social ads, we ensure you get the maximum ROI for your investment. Why It Matters: Paid ads offer instant visibility. Let’s make sure you’re seen by the right people at the right time.",
    image:
      "https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=400&h=250&fit=crop",
  },
  {
    icon: MapPin,
    title: "Local SEO – Own Your Local Market",
    description:
      "If your business serves a specific area, you need to dominate local searches. Our local SEO services focus on optimizing your online presence for local audiences. Through Google My Business optimization, local keyword targeting, and citation building, we make sure you appear prominently in local search results. Whether you’re a local service provider or a brick-and-mortar store, we help you attract customers from your area, increase foot traffic, and enhance your reputation. Why It Matters: 46% of all Google searches are looking for local information. Make sure you’re the first name they see.",
    image:
      "https://images.unsplash.com/photo-1526948531399-320e7e40f0ca?w=400&h=250&fit=crop",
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
              <div className="group relative bg-card rounded-2xl border border-border card-hover overflow-hidden h-full flex flex-col">
                {/* Service Image */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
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
                    className="p-0 h-auto text-primary hover:text-primary/80 group/btn self-start">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
