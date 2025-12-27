import { useParams } from "react-router-dom";
import { styleDiary } from "../data/localDiscoveries";

const LocalDiaryArticle = () => {
  const { id } = useParams();
  const entry = styleDiary.find((e) => e.id === Number(id));

  if (!entry) return <div className="py-32 text-center text-muted">Entry not found</div>;

  return (
    <article className="max-w-3xl mx-auto px-6 md:px-12 py-24">
      {/* Cover Image */}
      <div className="relative h-[70vh] w-full overflow-hidden mb-12">
        <img src={entry.image} alt={entry.location} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="heading-primary text-4xl md:text-6xl">{entry.location}</h1>
        </div>
      </div>

      {/* Content */}
      <p className="text-body text-[var(--color-primary-text)] leading-relaxed">{entry.caption}</p>
    </article>
  );
};

export default LocalDiaryArticle;
