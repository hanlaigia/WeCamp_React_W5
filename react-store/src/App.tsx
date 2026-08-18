import type React from "react";
import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import type { CartItem, Order, Product } from "./types";
import { PRODUCTS } from "./data/products";
import { Layout } from "./components/Layout";
import { ProductPage } from "./pages/ProductPage";
import { getDiscountedTotal } from "./components/CheckoutForm";
import { UserThemeProvider, useUserTheme } from "./state/UserThemeContext";
import { ConnectedHeader } from "./state/ConnectedHeader";
import { ConnectedCheckoutPage } from "./state/ConnectedCheckoutPage";
import { ConnectedOrderHistoryPage } from "./state/ConnectedOrderHistoryPage";
import { store, useAppDispatch, useAppSelector } from "./state/store";
import { addItem, removeItem, increase, decrease, clear } from "./state/cartSlice";
import { saveCart } from "./storage/persist";
// import { useReducer } from "react";
// import { cartReducer } from "./state/cartReducer";
// import { Header } from "./components/Header";
// import { CheckoutPage } from "./components/CheckoutPage";
// import { OrderHistoryPage } from "./components/OrderHistoryPage";
// import type { ThemeName, User } from "./types";

// let user: User | null = null;
// let theme: ThemeName = "light";

const getCartCount = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + item.quantity, 0);
};

const StoreApp = (): React.JSX.Element => {
  // const [cartItems, dispatch] = useReducer(cartReducer, []);
  const cartItems = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();
  const { theme } = useUserTheme();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    saveCart(cartItems);
  }, [cartItems]);

  const handleAddToCart = (product: Product): void => {
    dispatch(addItem(product.id));
  };

  const handleIncrease = (productId: string): void => {
    dispatch(increase(productId));
  };

  const handleDecrease = (productId: string): void => {
    dispatch(decrease(productId));
  };

  const handleRemoveItem = (productId: string): void => {
    dispatch(removeItem(productId));
  };

  const handleClear = (): void => {
    dispatch(clear());
  };

  const handlePlaceOrder = (): void => {
    const order: Order = {
      id: String(Date.now()),
      iterms: cartItems.map((item) => ({ ...item })),
      total: getDiscountedTotal(cartItems, PRODUCTS, ""),
    };
    setOrders((current) => [...current, order]);
    dispatch(clear());
  };

  // Assignment 4 — dispatch action type của useReducer
  // const handleAddToCart = (product: Product): void => {
  //   dispatch({ type: "ADD_ITEM", productId: product.id });
  // };
  // const handleIncrease = (productId: string): void => {
  //   dispatch({ type: "INCREASE", productId });
  // };
  // const handleDecrease = (productId: string): void => {
  //   dispatch({ type: "DECREASE", productId });
  // };
  // const handleRemoveItem = (productId: string): void => {
  //   dispatch({ type: "REMOVE_ITEM", productId });
  // };
  // const handleClear = (): void => {
  //   dispatch({ type: "CLEAR" });
  // };

  // Assignment 2 — login/theme là let, không re-render
  // const handleLogin = (): void => {
  //   user = { name: "Jane Citizen" };
  // };
  // const handleLogout = (): void => {
  //   user = null;
  // };
  // const handleToggleTheme = (): void => {
  //   theme = theme === "light" ? "dark" : "light";
  // };

  return (
    <Layout
      theme={theme}
      header={
        // <Header
        //   cartCount={getCartCount(cartItems)}
        //   user={user}
        //   theme={theme}
        //   onToggleTheme={handleToggleTheme}
        //   onLogin={handleLogin}
        //   onLogout={handleLogout}
        // />
        <ConnectedHeader cartCount={getCartCount(cartItems)} />
      }
    >
      <ProductPage
        products={PRODUCTS}
        cartItems={cartItems}
        onAddToCart={handleAddToCart}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onRemoveItem={handleRemoveItem}
        onClear={handleClear}
      />
      <div className="lower-panels">
        {/* <CheckoutPage user={user} items={cartItems} products={PRODUCTS} /> */}
        <ConnectedCheckoutPage
          items={cartItems}
          products={PRODUCTS}
          onPlaceOrder={handlePlaceOrder}
        />
        <ConnectedOrderHistoryPage orders={orders} />
      </div>
    </Layout>
  );
};

const App = (): React.JSX.Element => {
  return (
    <Provider store={store}>
      <UserThemeProvider>
        <StoreApp />
      </UserThemeProvider>
    </Provider>
  );
};

export default App;
