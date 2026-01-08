import { useState } from "react";
import Login from "./components/Login";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cart, setCart] = useState([]); // MUST be []

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
  <div className="app-container">
    <h1>E-Cart App</h1>
    <ProductList cart={cart} setCart={setCart} />
    <Cart cart={cart} />
  </div>
);

}

export default App;
