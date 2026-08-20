import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Login from "./pages/Login";
import type { Product } from "./types";
import './App.css';
import { useAuth } from "./context/AuthContext";

type CartItem = Product & { quantity: number };

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [darkMode, setDarkMode] = useState(false); // <-- NEW
  const { user, logout } = useAuth();

  // Optional: remember choice
  useEffect(() => {
    document.body.style.background = darkMode? "#121212" : "white";
  }, [darkMode]);

  const addToCart = (product: Product) => {
    if (!user) {
      alert("Please log in to add items to cart!");
      return;
    }
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item =>
          item.id === product.id? {...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, {...product, quantity: 1 }];
    });
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const updateQuantity = (id: string, amount: number) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id? {...item, quantity: Math.max(1, item.quantity + amount) } : item
      )
    );
  };

  const removeFromCart = (id: string) => {
    setCart(prevCart => prevCart.filter(item => item.id!== id));
  };

  const handleCartClick = () => {
    if (!user) {
      alert("Please Log In to view your cart!");
      return;
    }
    setShowCart(!showCart);
  };

  const handleCheckout = async () => {
  if (!user) {
    alert("Please Log In to checkout!");
    return;
  }

  try {
    const { collection, addDoc, serverTimestamp } = await import("firebase/firestore");
    const { db } = await import("./firebase"); // change to "./firebase/config" if that's where your firebase file is

    await addDoc(collection(db, "orders"), {
      email: user.email,
      uid: user.uid,
      items: cart,
      total: Number(totalPrice.toFixed(2)),
      createdAt: serverTimestamp(),
    });

    alert(`Order placed for ${user.email}! Total: R${totalPrice.toFixed(2)}`);
    setCart([]);
    setShowCart(false);
  } catch (error) {
    console.error(error);
    alert("Checkout failed: " + error.message);
  }
};

  return (
    <Router>
      <div className={darkMode? "dark-theme" : ""}>
        <header className="header" style={{ background: darkMode? '#1e1e1e' : 'white', borderBottom: darkMode? '1px solid #333' : '1px solid #eee' }}>
          <Link to="/" className="logo" style={{ color: darkMode? 'white' : 'black' }}>URBAN THREADS 🛍️</Link>

          <nav className="nav">
            <Link to="/" style={{ color: darkMode? 'white' : 'black' }}>Home</Link>
            <Link to="/shop" style={{ color: darkMode? 'white' : 'black' }}>Shop</Link>
            {user? (
              <>
                <span style={{ fontWeight: 'bold', fontSize: '14px', marginRight: '10px', color: darkMode? 'white' : 'black' }}>{user.email}</span>
                <button onClick={logout} style={{ background: darkMode? '#333' : 'white', color: darkMode? 'white' : 'black', border: '1px solid black', padding: '5px 12px', borderRadius: '5px', cursor: 'pointer' }}>Logout</button>
              </>
            ) : (
              <Link to="/login" style={{ color: darkMode? 'white' : 'black' }}>Login</Link>
            )}
          </nav>

          <div style={{display:'flex', gap:'10px', alignItems:'center'}}>
            <button
              onClick={() => setDarkMode(!darkMode)}
              style={{
                cursor:'pointer',
                padding:'8px 14px',
                borderRadius:'20px',
                border:'none',
                background: darkMode? 'white' : 'black',
                color: darkMode? 'black' : 'white',
                fontWeight:'bold'
              }}
            >
              {darkMode? '☀️ Light' : '🌙 Dark'}
            </button>
            <button onClick={handleCartClick} className="cart-btn">
              Cart ({totalItems})
            </button>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop addToCart={addToCart} darkMode={darkMode} />} />
          <Route path="/login" element={<Login />} />
        </Routes>

        {showCart && user && (
          <div className={`cart-sidebar ${showCart? 'open' : ''}`} style={{background: darkMode? '#1e1e1e' : 'white', color: darkMode? 'white' : 'black'}}>
            <h2>Your Cart</h2>
            {cart.length === 0? <p>Cart is empty</p> : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <div>
                        <p className="cart-item-name">{item.name}</p>
                        <p className="cart-item-price">R{item.price.toFixed(2)}</p>
                      </div>
                      <div className="quantity-controls">
                        <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                        <button onClick={() => removeFromCart(item.id)} style={{marginLeft:'8px', color:'red'}}>x</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-footer">
                  <div className="cart-total">Total: R{totalPrice.toFixed(2)}</div>
                  <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
                </div>
              </>
            )}
          </div>
        )}

        {showCart && <div className="overlay" onClick={() => setShowCart(false)}></div>}

      </div>
    </Router>
  );
}

export default App;