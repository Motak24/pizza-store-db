import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; // если используете react-router
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import FoodCard from "../FoodsCard/FoodsCard"; // импортируем карточку блюда
import { getRestaurantById } from "../../fetch/getRestaurants";
import { getFoods } from "../../fetch/getFoods";

function RestaurantPage() {
  const { id } = useParams(); // получаем id ресторана из URL
  const [restaurant, setRestaurant] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRestaurantData = async () => {
      try {
        setLoading(true);
        
        // Получаем информацию о ресторане
        const restaurantData = await getRestaurantById(id);
        setRestaurant(restaurantData);
        
        // Получаем блюда ресторана
        const foodsData = await getFoods(id);
        setFoods(foodsData);
        
      } catch (err) {
        setError("Ошибка при загрузке данных");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchRestaurantData();
    }
  }, [id]);

  if (loading) {
    return (
      <>
        <Header />
        <main className="main">
          <div className="container">
            <div className="loading">Загрузка...</div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !restaurant) {
    return (
      <>
        <Header />
        <main className="main">
          <div className="container">
            <div className="error">{error || "Ресторан не найден"}</div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      
      <main className="main">
        <div className="container">
          <div className="restaurant-header">
            <h1 className="restaurant-title">{restaurant.restaurant_name}</h1>
            <div className="restaurant-meta">
              <span className="restaurant-rating">⭐ {restaurant.restaurant_reviews}</span>
              <span className="restaurant-time">⏱ {restaurant.restaurant_delivery_time} мин</span>
              <span className="restaurant-price"> oт {restaurant.restaurant_min_price} ₽ </span>
              <span className="restaurant-category">{restaurant.restaurant_assortment}</span>
            </div>
          </div>
          
          <div className="foods-section">
            <h2 className="section-title">Меню</h2>
            {foods.length > 0 ? (
              <div className="cards">
                  {foods.map((food) => (
                  <FoodCard
                    key={food.product_id}
                    name={food.product_name}
                    description={food.product_description}
                    price={food.product_price}
                    image={food.product_img_path}
                    product_id={food.product_id}
                    restaurant_id={food.product_restaurant_id}
                  />
                ))}
              </div>
            ) : (
              <p className="no-foods">В этом ресторане пока нет блюд</p>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

export default RestaurantPage;