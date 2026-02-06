import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const funnelStages = [
  {
    name: "Awareness",
    color: "#208b8e",
    width: "100%",
    description:
      "Eye-catching visuals, engaging videos, and high-impact messaging that introduce your brand and attract a wide, relevant audience.",
    icon: "👁️",
  },
  {
    name: "Consideration",
    color: "#f7c948",
    width: "75%",
    description:
      "Value-driven content, compelling ads, and retargeting strategies that educate, build trust, and nurture potential customers.",
    icon: "🤔",
  },
  {
    name: "Conversion",
    color: "#e74c3c",
    width: "50%",
    description:
      "Strong call-to-action creatives, persuasive landing pages, and laser-focused campaigns designed to drive leads, sales, and measurable results.",
    icon: "🎯",
  },
];

export function FunnelSection() {
  return (
    <section className="py-14 lg:py-18 relative overflow-hidden bg-gray-50">
      <div className="section-container relative z-10">
        {/* Header */}
        <ScrollReveal className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary mb-6">
            Marketing Funnel
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Creative Work Across the{" "}
            <span className="gradient-text">Funnel</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            We craft powerful, tailored creatives for every stage:
          </p>
        </ScrollReveal>

        {/* Funnel Visualization */}
        <ScrollReveal className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Funnel Container */}
            <div className="relative flex flex-col items-center space-y-1">
              {funnelStages.map((stage, index) => (
                <motion.div
                  key={stage.name}
                  initial={{ opacity: 0, scale: 0.8, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.2,
                    type: "spring",
                    stiffness: 100,
                  }}
                  className="relative w-full flex flex-col items-center"
                  style={{ zIndex: funnelStages.length - index }}>
                  {/* Funnel Layer */}
                  <motion.div
                    className="relative flex items-center justify-center px-6 py-8 text-white font-bold text-xl shadow-2xl border-2 border-white/20 backdrop-blur-sm"
                    style={{
                      backgroundColor: stage.color,
                      width: stage.width,
                      clipPath:
                        index < funnelStages.length - 1
                          ? "polygon(2% 0%, 98% 0%, 96% 100%, 4% 100%)"
                          : "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                      margin: "0 auto",
                      boxShadow: "0 10px 30px -10px rgba(0,0,0,0.3)",
                    }}
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 15px 40px -10px rgba(0,0,0,0.4)",
                    }}>
                    {/* Icon and Name */}
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{stage.icon}</span>
                      <div className="text-left">
                        <div className="text-2xl font-bold">{stage.name}</div>
                      </div>
                    </div>

                    {/* Edit Indicator */}
                    <div className="absolute right-3 top-3 text-white/60 hover:text-white transition-colors cursor-pointer">
                      <svg
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 20 20">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.829-2.828z" />
                      </svg>
                    </div>
                  </motion.div>

                  {/* Description Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.2 + 0.3,
                    }}
                    className="mt-4 w-full max-w-2xl mx-auto">
                    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                      <p className="text-gray-700 leading-relaxed text-center">
                        {stage.description}
                      </p>
                    </div>
                  </motion.div>

                  {/* Connecting Lines */}
                  {index < funnelStages.length - 1 && (
                    <motion.div
                      className="w-1 h-8 bg-gradient-to-b from-gray-300 to-gray-400 mx-auto mt-2"
                      initial={{ height: 0 }}
                      animate={{ height: 32 }}
                      transition={{
                        duration: 0.8,
                        delay: index * 0.2 + 0.5,
                      }}
                    />
                  )}
                </motion.div>
              ))}
            </div>

            {/* Side Decorations */}
            <div className="absolute -left-10 top-1/4 w-20 h-20 bg-primary/10 rounded-full blur-xl" />
            <div className="absolute -right-10 top-1/2 w-16 h-16 bg-accent/10 rounded-full blur-xl" />
            <div className="absolute -left-8 bottom-1/4 w-12 h-12 bg-teal/10 rounded-full blur-xl" />
          </div>
        </ScrollReveal>

        {/* Bottom CTA */}
        {/* <ScrollReveal className="text-center mt-20" delay={1.0}>
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-teal/10 rounded-2xl p-8 max-w-3xl mx-auto border border-primary/20">
            <h3 className="text-2xl font-bold mb-4">
              <span className="gradient-text">Connect With Your Audience</span>
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With a blend of creativity, data-driven insights, and industry
              expertise, we ensure your audience doesn't just see your
              brand—they{" "}
              <span className="font-semibold text-primary">
                connect with it
              </span>
              , <span className="font-semibold text-accent">trust it</span>, and
              ultimately{" "}
              <span className="font-semibold text-teal">choose it</span>.
            </p>
          </div>
        </ScrollReveal> */}
      </div>
    </section>
  );
}
