import { useParams } from "react-router-dom";
import { articles } from "../data/articles";

const Article = () => {
  const { slug } = useParams();

  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="py-32 text-center text-muted">
        Article not found
      </div>
    );
  }

  return (
    <article>

      {/* 🔹 COVER IMAGE */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <img
          src={article.coverImage}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 h-full flex items-end px-6 md:px-12 pb-16">
          <div className="max-w-3xl">
            <span className="heading-secondary text-xs text-[var(--color-accent-cyan)]">
              {article.category}
            </span>

            <h1 className="heading-primary text-4xl md:text-6xl mt-4">
              {article.title}
            </h1>

            <p className="text-muted mt-4">
              By {article.author} • Studio Journal
            </p>
          </div>
        </div>
      </div>

      {/* 🔹 ARTICLE CONTENT */}
      <div className="px-6 md:px-12 max-w-3xl mx-auto py-24">
        {article.content.map((block, index) => {
          if (block.type === "paragraph") {
            return (
              <p key={index} className="text-body mb-8">
                {block.text}
              </p>
            );
          }

          if (block.type === "quote") {
            return (
              <blockquote
                key={index}
                className="text-quote text-2xl my-16"
              >
                “{block.text}”
              </blockquote>
            );
          }

          return null;
        })}
      </div>

    </article>
  );
};

export default Article;
