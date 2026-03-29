function FoodCard({ 
  name, 
  description, 
  price, 
  image, 
  product_id, 
  restaurant_id 
}) {

  const addToCart = () => {
    fetch("http://localhost:3400/cart/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user_id: 1,
            product_id: product_id,
            restaurant_id: restaurant_id
        })
    })
    .then(res => res.text())
    .then(data => {
        alert("Товар добавлен в корзину!");
    });
  };

  return (
    <div className="card card-food">
      <img src={image} className="card-image" alt={name} />
      
      <div className="card-text">
        <div className="card-heading">
          <h3 className="card-title">{name}</h3>
        </div>
        
        <p className="card-description">{description}</p>
        
        <div className="card-info">
          <div className="price">{price} ₽</div>
          <button onClick={addToCart} className="button button-add">
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;