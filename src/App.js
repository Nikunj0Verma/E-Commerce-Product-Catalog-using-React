import { useState,useEffect } from 'react';
import './App.css';
import Body from './Utils/Body';
import Navbar from './Utils/Navbar';
import product from "./product.json";

function App() {

  const initialQuantities = product.reduce((acc, item) => {
    acc[item.id] = 1;
    return acc;
  }, {});

  const getTotalQuantity = (items) => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const [value, setValue] = useState(initialQuantities)
  const [cartVisible, setCartVisible] = useState(false)
  const [cartItems, setCartItems] = useState([]);
  const [cart, setCart] = useState(getTotalQuantity(cartItems));

  const handledecrement = (id) => {
    setValue((prev) => ({
      ...prev,
      [id]: Math.max(prev[id] - 1, 1),
    }));
  };
  const handleincrement = (id) => {
    setValue((prev) => ({
      ...prev,
      [id]: Math.min(prev[id] + 1, 10),
    }));
  }

  const handleClick=()=>{
    setCartVisible(!cartVisible)
  }

  const handlecross=()=>{
    setCartVisible(false)
  }

    useEffect(() => {
    document.body.classList.toggle('cart-open', cartVisible);
  }, [cartVisible]);

  const managecart=(id)=>{
    setCart(value[id] + cart);
    const selectedProduct = product.find(item => item.id === id);
    if (!selectedProduct) return;
    const existingItem = cartItems.find(item => item.id === id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...selectedProduct, quantity: value[id] }]);
    }
  };

  const handledelete = (itemId) => {
    const updatedCart = cartItems
      .map(item => item.id === itemId ? { ...item, quantity: 1 } : item)
      .filter(item => item.id !== itemId);

    setCartItems(updatedCart);
    setCart(getTotalQuantity(updatedCart));
  };

  return (
    <div className="App">
      <Navbar handleClick={handleClick} cartVisible={cartVisible} value={value} handlecross={handlecross} cart={cart} cartItems={cartItems} setCartItems={setCartItems} handledelete={handledelete} setCart={setCart} getTotalQuantity={getTotalQuantity} ></Navbar>
      <h2 className='body__heading'>Featured Products</h2>
      <Body handleincrement={handleincrement} value={value} handledecrement={handledecrement} cartVisible={cartVisible} managecart={managecart}></Body>
    </div>
  );
}

export default App;
