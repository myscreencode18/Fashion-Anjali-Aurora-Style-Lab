import { Link } from "react-router-dom";

const StyleDiaryCard = ({ entry }) => {
  return (
    <Link to={`/local/style/${entry.id}`} className=" group relative overflow-hidden cursor-pointer">
      {/* Image */}
      <div className="relative h-[420px] w-full overflow-hidden">
        <img
          src={entry.image}
          alt={entry.location}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-500"></div>
      </div>

      {/* Text Content */}
      <div className="mt-5 space-y-3">
        <span className="heading-secondary text-xs tracking-widest text-[var(--color-tertiary-earth)]">
          {entry.location}
        </span>
        <p className="text-body text-[var(--color-primary-text)] leading-relaxed">
          {entry.caption}
        </p>
      </div>
    </Link>
  );
};

export default StyleDiaryCard;
