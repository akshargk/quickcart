import React from "react";
import ProductList from "./ProductList";

function HomePage({ products, onAddToCart, searchTerm }) {
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {searchTerm && (
        <h3>
          Found {filteredProducts.length} product
          {filteredProducts.length !== 1 ? "s" : ""}
        </h3>
      )}

      {filteredProducts.length > 0 ? (
        <ProductList
          products={filteredProducts}
          onAddToCart={onAddToCart}
        />
      ) : (
        <h2>No products found</h2>
      )}
    </div>
  );
}

export default HomePage;