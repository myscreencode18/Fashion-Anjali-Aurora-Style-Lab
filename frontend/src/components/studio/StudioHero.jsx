const StudioHero = () => {
  return (
    <div className="mb-24">
      <div className="relative h-[70vh] w-full overflow-hidden">

        <img
          src="/images/studio-feature.webp"
          alt="Studio Feature"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 h-full flex items-end px-6 md:px-12 pb-16">
          <div className="max-w-2xl">
            <span className="heading-secondary text-xs text-[var(--color-accent-cyan)]">
              FEATURED STORY
            </span>

            <h1 className="heading-primary text-4xl md:text-6xl mt-4">
              Fashion Beyond the Frame
            </h1>

            <p className="text-body text-muted mt-4">
              Exploring how personal style becomes cultural memory.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default StudioHero;
