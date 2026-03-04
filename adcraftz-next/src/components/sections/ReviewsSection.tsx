import { Star, Quote } from "lucide-react";
import Image from "next/image";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/ScrollReveal";

const reviews = [
  {
    text: "AdCraftz transformed our online presence completely. Their team understood our goals, built a solid strategy, and delivered leads consistently. Truly the best digital marketing agency we've worked with.",
    author: "Rajesh",
    role: "Business Owner",
    image:
      "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8fDB8fHww",
  },
  {
    text: "Transparent, responsive, and highly professional. They kept us updated at every step and delivered results better than what we expected. Our ad performance improved within just weeks.",
    author: "Priya",
    role: "Marketing Director",
    image:
      "https://images.unsplash.com/photo-1653379673398-ef3ce96555c1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGluZGlhbiUyMHBpY3R1cmVzJTIwZm9yY2xpZW50JTIwcmV2aWV3fGVufDB8fDB8fHww",
  },
  {
    text: "Exceptional creativity and execution. From website design to ad campaigns, the creativity and attention to detail were outstanding. Our brand visibility has grown significantly.",
    author: "Amit",
    role: "Startup Founder",
    image:
      "https://plus.unsplash.com/premium_photo-1689977927774-401b12d137d6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bWFufGVufDB8fDB8fHww",
  },
  {
    text: "Reliable team with proven results. We saw a huge difference in our lead quality and conversions after partnering with AdCraftz. Their strategies actually work.",
    author: "Sunita",
    role: "E-commerce Manager",
    image:
      "https://images.unsplash.com/photo-1656236577401-6c60e0baeed5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGluZGlhbiUyMHdvbWFufGVufDB8fDB8fHww",
  },
  {
    text: "They feel more like a growth partner than an agency. The team is proactive, gives valuable insights, and genuinely cares about the success of our business. Highly recommended.",
    author: "Vikram",
    role: "CEO",
    image:
      "https://images.unsplash.com/photo-1583071299210-c6c113f4ac91?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjN8fG1hbnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    text: "Full-funnel marketing done right. AdCraftz handled everything—from awareness campaigns to remarketing—and our ROI has never been better. Worth every rupee.",
    author: "Deepika",
    role: "Brand Manager",
    image:
      "https://media.istockphoto.com/id/1387061442/photo/portrait-of-woman-on-white-background-stock-photo.webp?a=1&b=1&s=612x612&w=0&k=20&c=K1FjcPs1AQlEXurMTr040kiMio93z08k92VoMUOfzDA=",
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 lg:py-22 relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/3 to-teal/5">

      <div className="section-container relative z-10">
        {/* Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          {/* <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary mb-6">
            Client Testimonials
          </div> */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Don&apos;t just take our word for it—hear from businesses we&apos;ve helped
            grow.
          </p>
        </ScrollReveal>

        {/* Reviews Grid */}
        <StaggerContainer
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          staggerDelay={0.1}>
          {reviews.map((review, index) => (
            <StaggerItem key={index}>
              <div className="bg-card rounded-2xl p-6 border border-border card-hover h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-200 shadow-black"
                    />
                  ))}
                </div>

                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-primary/30 mb-3" />

                {/* Review Text */}
                <p className="text-muted-foreground mb-6 leading-relaxed flex-1">
                  &quot;{review.text}&quot;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <Image
                    src={review.image}
                    alt={review.author}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div>
                    <div className="font-semibold">{review.author}</div>
                    <div className="text-sm text-muted-foreground">
                      {review.role}
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
