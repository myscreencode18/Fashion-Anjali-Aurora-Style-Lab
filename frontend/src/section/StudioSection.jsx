import { useState } from "react";
import StudioHero from "../components/studio/StudioHero";
import StudioCategories from "../components/studio/StudioCategories";
import StudioGrid from "../components/studio/StudioGrid";

const StudioSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <section className="section-studio px-6 md:px-12 lg:px-20 py-24">
      <StudioHero />

      <StudioCategories
        active={activeCategory}
        setActive={setActiveCategory}
      />

      <StudioGrid activeCategory={activeCategory} />
    </section>
  );
};

export default StudioSection;
