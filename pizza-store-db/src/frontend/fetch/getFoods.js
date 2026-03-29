export const getFoods = async (restaurantId) => {
  try {
    const response = await fetch(`http://localhost:3400/products/${restaurantId}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Ошибка загрузки блюд:", error);
    return [];
  }
};
