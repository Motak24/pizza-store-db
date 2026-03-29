// Restaurants.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getRestaurants } from "../../fetch/getRestaurants";
import RestaurantCard from "../RestaurantCard/RestaurantCard";

function Restaurants({ search }) {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getRestaurants();
      console.log("Данные с сервера:", data); // ПОСМОТРИТЕ ЭТОТ ЛОГ
      setRestaurants(data);
    };

    fetchData();
  }, []);

  const filteredRestaurants = restaurants.filter((item) =>
  item.restaurant_name
    .toLowerCase()
    .includes(search.toLowerCase())
);

  return (
    <>
      {filteredRestaurants.map((item) => {
        console.log("Текущий элемент:", item); // И ЭТОТ ЛОГ
        return (
          <Link 
            to={`/restaurant/${item.restaurant_id}`}
            key={item.restaurant_id}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <RestaurantCard
              title={item.restaurant_name}
              time={item.restaurant_delivery_time + " мин"}
              rating={item.restaurant_reviews}
              price={"От " + item.restaurant_min_price + " ₽"}
              category={item.restaurant_assortment}
              image={item.restaurant_img_path}
            />
          </Link>
        );
      })}
    </>
  );
}

export default Restaurants;