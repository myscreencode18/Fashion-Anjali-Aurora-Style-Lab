import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen bg-[var(--color-bg-primary)] flex items-center px-6 md:px-12 lg:px-20">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="space-y-8">

          {/* Brand Name */}
          <div>
            <h1 className="heading-secondary text-sm md:text-base text-[var(--color-text-muted)]">
              ANJALI AURORA
            </h1>

            <h2 className="heading-primary text-4xl md:text-5xl lg:text-6xl mt-3">
              STYLE. STORIES. INDORE.
            </h2>
          </div>

          {/* Philosophy Quote */}
          <p className="text-quote text-xl md:text-2xl max-w-xl">
            “Fashion is a canvas for self-expression.”
          </p>

          {/* CTA */}
          <button className="group inline-flex items-center gap-3 border border-[var(--color-text-primary)] px-6 py-3 hover-glow">
            <span className="heading-secondary text-xs">
              Explore Now
            </span>
            <span className="w-6 h-[1px] bg-current transition-all duration-300 group-hover:w-10"></span>
          </button>

        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">

            {/* Cyan Glow Frame */}
            <div className="absolute inset-0 border-2 border-[var(--color-accent-cyan)] blur-sm opacity-70"></div>

            {/* Image */}
            <img
              src="/images/anjali-hero.png"
              alt="Anjali Singh in floral maxi dress"
              className="relative z-10 w-[280px] sm:w-[340px] md:w-[380px] lg:w-[420px] object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
