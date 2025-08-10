import Cart from "./Cart";
import "./Navbar.css"


const Navbar = ({ handleClick, cartVisible,handlecross,cart,cartItems,setCartItems,value,handledelete,setCart,getTotalQuantity }) => {
  return (
    <>
      {cartVisible && <div className="cart-overlay"></div>}
      <div className="navbar">
        <ul>
          <li>
            <h2><a className='navbar__logo' href="#">ShopCart</a></h2>
          </li>
          <li>
            <a className='navbar__home' href="#">Home</a>
          </li>
          <li className='navbar__products'>
            <a href="#">Products</a>
          </li>
          <li className='navbar__categories'>
            <a href="#">Categories</a>
          </li>
        </ul>
        <button onClick={handleClick} className='navbar__button'>
          <i className="fa-solid fa-cart-shopping"></i>
          <span className="cart__count">{cart}</span>
        </button>
        {cartVisible && <Cart handlecross={handlecross} cart={cart} cartItems={cartItems} setCartItems={setCartItems} value={value} handledelete={handledelete} setCart={setCart} getTotalQuantity={getTotalQuantity}/>}
      </div>
    </>
  );
};

export default Navbar;
