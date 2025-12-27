const LocalHero = () => {
  return (
    <div className="mb-24">
      <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">

      
        <img
          src="/images/indore-hero.webp"
          alt="Indore Style & Discoveries"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/45"></div>

     
        <div className="relative z-10 h-full flex items-end px-6 md:px-12 pb-16">
          <div className="max-w-3xl">

            <span className="heading-secondary text-xs text-[var(--color-tertiary-earth)] tracking-widest">
              LOCAL STYLE & DISCOVERIES
            </span>

            <h2 className="heading-primary text-4xl md:text-6xl mt-4">
              The Indore Edit
            </h2>

            <p className="text-body text-muted mt-6 max-w-xl">
              Exploring fashion, craft, and everyday style moments rooted
              in Madhya Pradesh — through streets, markets, and stories
              that feel like home.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default LocalHero;
