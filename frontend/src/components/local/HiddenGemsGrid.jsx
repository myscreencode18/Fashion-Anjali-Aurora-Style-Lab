import HiddenGemCard from "./HiddenGemCard";
import { hiddenGems } from "../../data/localDiscoveries";

const HiddenGemsGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
      {hiddenGems.map((gem) => (
        <HiddenGemCard key={gem.id} gem={gem} />
      ))}
    </div>
  );
};

export default HiddenGemsGrid;
