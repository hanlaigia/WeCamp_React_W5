import type React from "react";
// Assignment 2 bước 4 — ProductPage không còn useState
// import { useState } from "react";
import type { CartItem, Product } from "../types";
import { ProductList } from "../components/ProductList";
import { CartPanel } from "../components/CartPanel";

interface ProductPageProps {
  products: Product[];
  // Assignment 2 bước 3 — nhận lại cart từ App
  cartItems: CartItem[];
  onAddToCart: (product: Product) => void;
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
  onRemoveItem: (productId: string) => void;
  onClear: () => void;
}

export const ProductPage = ({
  products,
  // Assignment 2 bước 4 — dùng cart từ App, không giữ state local
  cartItems,
  onAddToCart,
  onIncrease,
  onDecrease,
  onRemoveItem,
  onClear,
}: ProductPageProps): React.JSX.Element => {
  // Assignment 1 — cart là useState trong ProductPage
  // const [cartItems, setCartItems] = useState<CartItem[]>([]);
  //
  // const handleAddToCart = (product: Product): void => {
  //   const existing = cartItems.find((item) => item.productId === product.id);
  //   if (existing) {
  //     setCartItems(
  //       cartItems.map((item) =>
  //         item.productId === product.id
  //           ? { ...item, quantity: item.quantity + 1 }
  //           : item
  //       )
  //     );
  //     return;
  //   }
  //   setCartItems([...cartItems, { productId: product.id, quantity: 1 }]);
  // };
  //
  // const handleIncrease = (productId: string): void => {
  //   setCartItems(
  //     cartItems.map((item) =>
  //       item.productId === productId
  //         ? { ...item, quantity: item.quantity + 1 }
  //         : item
  //     )
  //   );
  // };
  //
  // const handleDecrease = (productId: string): void => {
  //   setCartItems(
  //     cartItems
  //       .map((item) =>
  //         item.productId === productId
  //           ? { ...item, quantity: item.quantity - 1 }
  //           : item
  //       )
  //       .filter((item) => item.quantity > 0)
  //   );
  // };
  //
  // const handleRemoveItem = (productId: string): void => {
  //   setCartItems(cartItems.filter((item) => item.productId !== productId));
  // };
  //
  // const handleClear = (): void => {
  //   setCartItems([]);
  // };

  return (
    <div className="store-grid">
      <ProductList
        products={products}
        cartItems={cartItems}
        // handleAddToCart
        onAddToCart={onAddToCart}
      />
      <CartPanel
        items={cartItems}
        products={products}
        // handleIncrease / handleDecrease / handleRemoveItem / handleClear
        onIncrease={onIncrease}
        onDecrease={onDecrease}
        onRemoveItem={onRemoveItem}
        onClear={onClear}
      />
    </div>
  );
};
