import StyleDiaryCard from "./StyleDiaryCard";
import { styleDiary } from "../../data/localDiscoveries";

const StyleDiaryGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

      {styleDiary.map((entry) => (
        <StyleDiaryCard key={entry.id} entry={entry} />
      ))}

    </div>
  );
};

export default StyleDiaryGrid;
