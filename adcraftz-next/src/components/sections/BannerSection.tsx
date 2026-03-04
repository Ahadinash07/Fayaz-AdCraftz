export function BannerSection() {
  return (
    <section className="relative w-full h-screen mt-16 overflow-hidden bg-gradient-to-br from-primary/5 via-accent/3 to-teal/5">
      <img
        src="/images/digital-marketing-banner.jpg"
        alt="Digital Marketing"
        className="w-full h-full object-cover"
      />
      {/* Subtle gradient overlay for better blending */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />
    </section>
  );
}
