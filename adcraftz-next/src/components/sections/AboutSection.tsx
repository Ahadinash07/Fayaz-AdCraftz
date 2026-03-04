import { CheckCircle, Zap } from "lucide-react";
import Image from "next/image";
import {
  ScrollReveal,
} from "@/components/animations/ScrollReveal";

export function AboutSection() {
  return (
    <section id="about" className="py-12 lg:p-12 bg-gradient-to-br from-primary/5 via-accent/3 to-teal/5 relative overflow-hidden">

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image/Visual */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="relative aspect-square max-w-lg mx-auto">
                {/* Main Image */}
                <div className="absolute inset-4 rounded-3xl gradient-bg opacity-20" />
                <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-soft-lg border border-border">
                  <Image
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop"
                    alt="AdCraftz Team"
                    width={600}
                    height={600}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 bg-card rounded-2xl p-4 shadow-soft-lg border border-border animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Trusted</div>
                      <div className="text-xs text-muted-foreground">
                        by 500+ clients
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="absolute -bottom-4 -left-4 bg-card rounded-2xl p-4 shadow-soft-lg border border-border animate-float"
                  style={{ animationDelay: "1s" }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Fast Results</div>
                      <div className="text-xs text-muted-foreground">
                        Within weeks
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right - Content */}
          <ScrollReveal direction="right">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
                About US
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Welcome to AdCraftz
              </h2>

              <p className="text-lg text-muted-foreground">
                The Best Digital Marketing Agency in Hyderabad.
              </p>

              <p className="text-muted-foreground">
                At AdCraftz, we believe every business deserves a powerful
                digital presence that drives real growth. What started as a
                small team with a passion for creativity and performance has
                grown into one of the best digital marketing agencies in
                Hyderabad, trusted by brands across industries.
                <br /> We built AdCraftz with one simple vision: to make digital
                marketing transparent, result-oriented, and accessible for every
                business whether small, growing, or established.
                <br /> Over the years, we’ve helped businesses strengthen their
                identity online by crafting meaningful strategies across website
                development, social media management, content creation, paid
                advertising, and local SEO. Our approach is simple—understand
                your brand, understand your audience, and craft digital
                solutions that move your business forward.
              </p>

              {/* <StaggerContainer
                className="grid sm:grid-cols-3 gap-4 pt-4"
                staggerDelay={0.1}>
                {features.map((feature) => (
                  <StaggerItem key={feature.title}>
                    <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                      <feature.icon className="w-8 h-8 text-primary mb-3" />
                      <h4 className="font-semibold mb-1">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer> */}

              <blockquote className="border-l-4 border-primary pl-6 py-2 mt-6">
                <p className="text-lg italic text-muted-foreground">
                  &quot;Why AdCraftz?&quot;
                </p>
                <p className="text-lg italic text-muted-foreground">
                  Because we don&apos;t operate like a typical agency. As the Best
                  Digital Marketing Agency in Hyderabad, we act as your
                  strategic growth partner, not just a service provider.
                  <br />
                  Whether you&apos;re a startup seeking brand awareness or an
                  established business aiming for consistent lead flow and
                  revenue growth, we tailor every strategy to your goals, your
                  market, and your audience.
                </p>
                <p className="py-2 gradient-text">
                  At AdCraftz, your success isn&apos;t just a project, it&apos;s our
                  mission.
                </p>
              </blockquote>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
