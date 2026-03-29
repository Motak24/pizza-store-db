import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getFoods } from "../../fetch/getFoods";
import FoodCard from "../FoodsCard/FoodsCard";

function Foods() {
  const [foods, setFoods] = useState([]);
  const { id } = useParams(); 

  useEffect(() => {
    const fetchData = async () => {
      const data = await getFoods(id);
      setFoods(data);
    };

    if (id) {
      fetchData();
    }
  }, [id]); 

  return (
    <section className="foods">
      <h2 className="section-title">Меню ресторана</h2>
      
      <div className="cards cards-foods">
        {foods.map((item) => (
          <FoodCard
            key={item.product_restaurant_id}
            name={item.product_name}
            description={item.product_description}
            price={item.product_price}
            image={item.product_img_path}
          />
        ))}
      </div>
    </section>
  );
}

export default Foods;
