import OutfitCarousel from "../components/looks/OutfitCarousel";

const LooksSection = () => {
  return (
    <section className="section-studio min-h-screen px-6 md:px-12 lg:px-20 py-24">
      
      {/* Section Intro */}
      <div className="max-w-4xl mb-16">
        <h2 className="heading-primary text-4xl md:text-5xl mb-4">
          The Looks
        </h2>
        <p className="text-body text-muted max-w-2xl">
          Curated outfits that blend editorial fashion with everyday storytelling —
          styled, worn, and lived in.
        </p>
      </div>

      {/* Filters + Carousel */}
      <OutfitCarousel />
    </section>
  );
};

export default LooksSection;
