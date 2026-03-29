// RestaurantCard.jsx
function RestaurantCard({ title, time, rating, price, category, image }) {
  return (
    <div className="card card-restaurant">
      <img src={image} className="card-image" alt={title} />
      
      <div className="card-text">
        <div className="card-heading">
          <h3 className="card-title card-title-reg">{title}</h3>
        </div>
        
        <div className="card-info">
          <div className="rating">{rating}</div>
          <div>{time}</div>
          <div>{price}</div>
        </div>
      </div>
    </div>
  );
}

export default RestaurantCard;