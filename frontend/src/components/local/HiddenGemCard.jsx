import { Link } from "react-router-dom";

const HiddenGemCard = ({ gem }) => {
  return (
    <Link
      to={`/local/gem/${gem.id}`}
      className="group  relative overflow-hidden cursor-pointer"
    >
      {/* Image */}
      <div className="relative  h-[360px] w-full overflow-hidden">
        <img
          src={gem.image}
          alt={gem.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors duration-500"></div>
      </div>

      {/* Text Content */}
      <div className="mt-5 space-y-2">
        <h3 className="heading-primary text-2xl text-[var(--color-primary-text)]">
          {gem.name}
        </h3>

        <span className="heading-secondary text-xs tracking-widest text-[var(--color-tertiary-earth)]">
          {gem.craft} • {gem.location}
        </span>

        <p className="text-body text-[var(--color-primary-text)] mt-2">
          {gem.description}
        </p>

        {gem.link && (
          <span className="inline-block mt-3 text-[var(--color-accent-cyan)] heading-secondary text-xs tracking-widest">
            Discover More
          </span>
        )}
      </div>
    </Link>
  );
};

export default HiddenGemCard;
