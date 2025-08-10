import "./Cart.css";

const Cart = ({ handlecross, cart, cartItems, setCartItems,handledelete,setCart,getTotalQuantity,value }) => {
const handleQuantityChange = (id, delta) => {
  const updatedCart = cartItems
    .map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + delta;
        return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
      }
      return item;
    });

  setCartItems(updatedCart);
  setCart(getTotalQuantity(updatedCart)); 
};


  const calculateTotal = () => {
    return cartItems
      .reduce((sum, item) => sum + item.price * item.quantity, 0)
      .toFixed(2);
  };

  if (cart != 0) {
    return (
      <div className='cart-popup2'>
        <div className="popup__heading">
          <h5>Your Shopping Cart</h5>
          <button onClick={() => { handlecross() }} className="popup__cross">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="popup__items">
          <ul className="popup__items-list">
            {cartItems.map(item => (
              <li key={item.id} className="popup">
                <img className="popup__item-image" src={item.image} alt=""/>
                <div className="popup__items-info">
                  <span className="popup__item-name">{item.name}</span>
                  <div className="popup__items-priceinfo">
                    <div>
                    <button onClick={() => handleQuantityChange(item.id, -1)} className="item-decrease">
                      <i className="fas fa-minus"></i>
                    </button>
                     <input type="number" className="item-numbers" min={1} max={10} readOnly value={item.quantity} />
                    <button onClick={() => handleQuantityChange(item.id, 1)} className="item-increase">
                      <i className="fas fa-plus"></i>
                    </button>
                    </div>
                    <div>
                  <span className="cart-item__price">₹{(item.price * item.quantity).toFixed(2)}</span>
                  <i onClick={()=>{handledelete(item.id)}} class="popup__delete fa-solid fa-trash"></i>
                    </div>
                  </div>
                <div className="line2"></div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="line"></div>
        <div className="cart__price">
          <h5 className="total_price">Total: ₹{calculateTotal()}</h5>
          <button className="checkout">Checkout</button>
        </div>
      </div >
    )
  }
  else {
    return (

      <div className='cart-popup'>
        <div className="popup__heading">
          <h5>Your Shopping Cart</h5>
          <button onClick={() => { handlecross() }} className="popup__cross">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="popup__info">
          <i className=" popup__cart fa-solid fa-cart-shopping"></i>
          <p className="cart__desc">Your cart is empty</p>
          <p className="cart__msg">Start shopping to add items to your cart</p>
        </div>
      </div>
    )

  }
}

export default Cart
