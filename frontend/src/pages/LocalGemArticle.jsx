import { useParams } from "react-router-dom";
import { hiddenGems } from "../data/localDiscoveries";

const LocalGemArticle = () => {
  const { id } = useParams();
  const gem = hiddenGems.find((g) => g.id === Number(id));

  if (!gem)
    return (
      <div className="py-32 text-center text-muted">Hidden Gem not found</div>
    );

  return (
    <article className="max-w-3xl mx-auto px-6 md:px-12 py-24">
      {/* Cover Image */}
      <div className="relative h-[70vh] w-full overflow-hidden mb-12">
        <img src={gem.image} alt={gem.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="heading-primary text-4xl md:text-6xl">{gem.name}</h1>
          <span className="heading-secondary text-xs tracking-widest text-[var(--color-tertiary-earth)]">
            {gem.craft} • {gem.location}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-body text-[var(--color-primary-text)] leading-relaxed">
        {gem.description}
      </p>

      {gem.link && (
        <a
          href={gem.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block text-[var(--color-accent-cyan)] heading-secondary text-xs tracking-widest hover:underline transition"
        >
          Visit Store / Learn More
        </a>
      )}
    </article>
  );
};

export default LocalGemArticle;
