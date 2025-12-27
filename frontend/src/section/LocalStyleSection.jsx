import { useState } from "react";
import LocalHero from "../components/local/LocalHero";
import LocalTabs from "../components/local/LocalTabs";
import StyleDiaryGrid from "../components/local/StyleDiaryGrid";
import HiddenGemsGrid from "../components/local/HiddenGemsGrid";
// Map will come later

const LocalStyleSection = () => {
  const [activeTab, setActiveTab] = useState("style");

  return (
    <section className="bg-[var(--color-bg-charcoal)] py-32">

      {/* Section Hero */}
      <LocalHero />

      {/* Tabs */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <LocalTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Content */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto mt-20">
        {activeTab === "style" && <StyleDiaryGrid />}
        {activeTab === "gems" && <HiddenGemsGrid />}
        {activeTab === "map" && (
          <div className="text-muted text-center py-32">
            Indore Style Map — Coming Soon
          </div>
        )}
      </div>

    </section>
  );
};

export default LocalStyleSection;
