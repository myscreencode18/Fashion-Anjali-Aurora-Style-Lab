const categories = ["All", "Handcrafted", "Ethically Sourced", "Sustainable"];

const ShopFilter = ({ filter, setFilter }) => {
  return (
    <div className="flex gap-6 overflow-x-auto mb-6">
      {categories.map((cat) => {
        const isActive = filter === cat;
        return (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`heading-secondary text-xs tracking-widest whitespace-nowrap transition-colors duration-300 ${
              isActive
                ? "text-[var(--color-tertiary-earth)]"
                : "text-muted hover:text-[var(--color-accent-cyan)]"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};

export default ShopFilter;
