import React from "react";
import { useParams } from "react-router-dom";
import ProductList from "./ProductList";

function CategoryPage({ products, onAddToCart }) {
  const { category } = useParams();

  const filteredProducts = products.filter(
    (product) =>
      product.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div>
      <h2>{category} Products</h2>

      {filteredProducts.length > 0 ? (
        <ProductList
          products={filteredProducts}
          onAddToCart={onAddToCart}
        />
      ) : (
        <h3>No products found</h3>
      )}
    </div>
  );
}

export default CategoryPage;