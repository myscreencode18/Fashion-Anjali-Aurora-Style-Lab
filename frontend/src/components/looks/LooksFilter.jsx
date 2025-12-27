const filters = ["All", "Casual", "Travel", "Boho", "Formal"];

const LooksFilter = ({ active, setActive }) => {
  return (
    <div className="flex gap-4 mb-10 flex-wrap">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActive(filter)}
          className={`heading-secondary text-xs px-4 py-2 border
            ${
              active === filter
                ? "text-[var(--color-accent-cyan)] border-[var(--color-accent-cyan)]"
                : "text-[var(--color-text-muted)] border-transparent hover-glow"
            }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default LooksFilter;
