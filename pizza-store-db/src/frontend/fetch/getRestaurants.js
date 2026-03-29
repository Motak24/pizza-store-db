// getRestaurants.js
export const getRestaurants = async () => {
  try {
    const response = await fetch("http://localhost:3400/restaurants");
    if (!response.ok) {
      throw new Error("Ошибка загрузки ресторанов");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Ошибка загрузки ресторанов:", error);
    return [];
  }
};

export const getRestaurantById = async (id) => {
  // Проверяем, что ID существует
  if (!id) {
    throw new Error("ID ресторана не указан");
  }

  try {
    const response = await fetch(`http://localhost:3400/restaurants/${id}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Ресторан не найден");
      }
      throw new Error("Ошибка загрузки ресторана");
    }
    
    const data = await response.json(); 
    return data;
  } catch (error) {
    console.error("Ошибка загрузки ресторана:", error);
    throw error;
  }
};