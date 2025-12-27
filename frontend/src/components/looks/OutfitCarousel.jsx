import { useState } from "react";
import OutfitCard from "./OutfitCard";
import ExpandedLook from "./ExpandedLook";
import LooksFilter from "./LooksFilter";
import { looks } from "../../data/looks";

const OutfitCarousel = () => {
  const [activeLook, setActiveLook] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredLooks =
    activeFilter === "All"
      ? looks
      : looks.filter((look) => look.category === activeFilter);

  return (
    <>
      {/* FILTER */}
      <LooksFilter
        active={activeFilter}
        setActive={setActiveFilter}
      />

      {/* CAROUSEL */}
      <div className="flex gap-8 overflow-x-auto pb-6">
        {filteredLooks.map((look) => (
          <OutfitCard
            key={look.id}
            outfit={look}
            setActiveLook={setActiveLook}
          />
        ))}
      </div>

      {/* EXPANDED OVERLAY */}
      {activeLook && (
        <ExpandedLook
          look={activeLook}
          onClose={() => setActiveLook(null)}
        />
      )}
    </>
  );
};

export default OutfitCarousel;
