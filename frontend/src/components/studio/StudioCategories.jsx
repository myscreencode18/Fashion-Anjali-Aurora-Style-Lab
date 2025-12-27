const categories = [
  "All",
  "Trends",
  "Behind the Scenes",
  "Interviews",
  "Travel Style",
];

const StudioCategories = ({ active, setActive }) => {
  return (
    <div className="flex gap-6 mb-16 overflow-x-auto">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className={`heading-secondary text-xs whitespace-nowrap ${
            active === cat
              ? "text-[var(--color-accent-cyan)]"
              : "text-muted hover-glow"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default StudioCategories;
