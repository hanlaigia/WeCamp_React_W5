import type React from "react";
import { useState } from "react";
import type { CartItem, Product } from "../types";
import { ProductCard } from "./ProductCard";
import { ProductSearch, getFilteredProducts } from "./ProductSearch";

interface ProductListProps {
  products: Product[];
  cartItems?: CartItem[];
  onAddToCart: (product: Product) => void;
}

export const getInCartQuantity = (
  items: CartItem[],
  productId: string
): number => {
  const match = items.find((item) => item.productId === productId);
  return match?.quantity ?? 0;
};

export const ProductList = ({
  products,
  cartItems = [],
  onAddToCart,
}: ProductListProps): React.JSX.Element => {
  const [query, setQuery] = useState("");

  const handleQueryChange = (nextQuery: string): void => {
    setQuery(nextQuery);
  };

  const visibleProducts = getFilteredProducts(products, query);

  return (
    <section className="panel">
      <h2>Products</h2>
      <ProductSearch
        products={products}
        query={query}
        onQueryChange={handleQueryChange}
      />
      <div className="product-list">
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            inCartQuantity={getInCartQuantity(cartItems, product.id)}
          />
        ))}
      </div>
    </section>
  );
};
