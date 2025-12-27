const sizeClasses = {
  large: "h-[500px]",
  medium: "h-[420px]",
  small: "h-[360px]"
};

const ProductCard = ({ product }) => {
  return (
    <a
      href={product.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block overflow-hidden rounded-xl shadow-md bg-[var(--color-bg)] transition-transform duration-300 hover:scale-105`}
    >
      {/* Image */}
      <div className={`relative w-full ${sizeClasses[product.size]} overflow-hidden`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay for hover CTA */}
       
       
      </div>

      {/* Text */}
    <div className="p-4 space-y-2 relative">
  <h3 className="heading-primary text-2xl text-[var(--color-primary-text)]">{product.name}</h3>
  <span className="heading-secondary text-xs tracking-widest text-[var(--color-tertiary-earth)]">
    {product.artisan} • {product.tag}
  </span>
  <p className="text-body text-[var(--color-primary-text)]">{product.description}</p>

  {/* Subtle CTA */}
  <span className="inline-block mt-2 text-[var(--color-accent-cyan)] heading-secondary text-xs tracking-widest transition-colors duration-300 group-hover:text-[var(--color-primary-text)]">
    Shop →
  </span>
</div>

    </a>
  );
};

export default ProductCard;
