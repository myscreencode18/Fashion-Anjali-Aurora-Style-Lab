import ArticleCard from "./ArticleCard";

const articles = [
  {
    id: 1,
    title: "Inside a Creative Morning",
    slug: "inside-a-creative-morning",
    image: "/images/a1.png",
    size: "large",
    category: "Behind the Scenes",
  },
  {
    id: 2,
    title: "Why Earthy Tones Matter",
    slug: "why-earthy-tones-matter",
    image: "/images/a2.png",
    size: "medium",
    category: "Trends",
  },
  {
    id: 3,
    title: "Styling for Travel Days",
    slug: "styling-for-travel-days",
    image: "/images/a3.png",
    size: "small",
    category: "Travel Style",
  },
];
const StudioGrid = ({ activeCategory }) => {
  const filteredArticles =
    activeCategory === "All"
      ? articles
      : articles.filter(
          (article) => article.category === activeCategory
        );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      {filteredArticles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
};

export default StudioGrid;
