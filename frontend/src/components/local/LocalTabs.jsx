const tabs = [
  { label: "Style Diary", value: "style" },
  { label: "Hidden Gems", value: "gems" },
  { label: "Indore Map", value: "map" },
];

const LocalTabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex gap-8 border-b border-white/10 pb-4 overflow-x-auto">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.value;

        return (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`
              relative pb-3 whitespace-nowrap
              heading-secondary text-xs tracking-widest
              transition-colors duration-300
              ${
                isActive
                  ? "text-[var(--color-tertiary-earth)]"
                  : "text-muted hover:text-[var(--color-accent-cyan)]"
              }
            `}
          >
            {tab.label}

            {/* Active underline */}
            {isActive && (
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-[var(--color-tertiary-earth)]"></span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default LocalTabs;
