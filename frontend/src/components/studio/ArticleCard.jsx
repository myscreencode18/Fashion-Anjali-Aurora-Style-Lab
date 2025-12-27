import { Link } from "react-router-dom";

const sizeClasses = {
  large: "md:col-span-2 h-[420px]",
  medium: "h-[360px]",
  small: "h-[300px]",
};

const ArticleCard = ({ article }) => {
  return (
    <Link to={`/studio/${article.slug}`}>
      <div className={`relative overflow-hidden ${sizeClasses[article.size]}`}>
        <img
          src={article.image}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 p-6 h-full flex flex-col justify-end">
          <span className="heading-secondary text-xs text-[var(--color-accent-cyan)]">
            {article.category}
          </span>

          <h3 className="heading-primary text-2xl mt-3">
            {article.title}
          </h3>
        </div>
      </div>
    </Link>
  );
};

export default ArticleCard;
