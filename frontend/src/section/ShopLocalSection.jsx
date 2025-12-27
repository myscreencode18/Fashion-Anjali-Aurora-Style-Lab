import { useState } from "react";
import ProductCard from "../components/shop/ProductCard";
import { localProducts } from "../data/localProducts";
import ShopFilter from "../components/shop/ShopFilter";

const ShopLocalSection = () => {
  const [filter, setFilter] = useState("All");

  const filteredProducts =
    filter === "All"
      ? localProducts
      : localProducts.filter((p) => p.category === filter);

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24">
      {/* Heading */}
      <h2 className="heading-primary text-4xl md:text-5xl mb-6">Shop Local & Sustainable</h2>
      <p className="text-body text-muted mb-12 max-w-3xl">
        Curated selection of ethically made, locally sourced, and sustainably produced fashion and accessories.
      </p>

      {/* Filter */}
      <ShopFilter filter={filter} setFilter={setFilter} />

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 auto-rows-auto mt-10">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ShopLocalSection;
