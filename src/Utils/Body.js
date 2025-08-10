import product from "../product.json"

const Body = ({handledecrement,handleincrement,value,managecart}) => {
    return (
        <div className={'body'}>
            <div className="container">
                {product.map((info) => {
                    return (
                        <div className="container__first">
                            <img className="container__image" src={info.image} alt="" />
                            <div className="container__info">
                                <h5>{info.name}</h5>
                                <p>{info.description}</p>
                                <div className="item-info">
                                    <span className="item-category">{info.category}</span>
                                    <span className="item-price">₹{info.price}</span>
                                </div>
                                <div className="item-quantity">
                                    <button onClick={()=> handledecrement(info.id)} className="item-decrease">
                                        <i className="fas fa-minus"></i>
                                    </button>
                                    <input type="number" className="item-numbers" min={1} max={10} readOnly value={value[info.id]} />
                                    <button onClick={()=>handleincrement(info.id)} className="item-increase">
                                        <i className="fas fa-plus"></i>
                                    </button>
                                </div>
                                <button onClick={()=>{managecart(info.id)}} className="container-addtocart">
                                    <i className="fa-solid fa-cart-plus"></i>&nbsp;&nbsp;&nbsp;Add to Cart
                                </button>
                            </div>

                        </div>
                            )
                    })}
            </div>
        </div>
    )
}

export default Body
