import { useEffect, useState } from "react";
import "./Cart.css";

function Cart() {
    const [cart, setCart] = useState([]);
    const userId = 1;

    useEffect(() => {
        fetch(`http://localhost:3400/cart/${userId}`)
            .then(res => res.json())
            .then(data => setCart(data));
    }, []);

    const removeItem = (cart_id) => {
        fetch(`http://localhost:3400/cart/remove/${cart_id}`, {
            method: "DELETE"
        }).then(() => {
            setCart(cart.filter(item => item.cart_id !== cart_id));
        });
    };

    const updateQuantity = (cart_id, quantity) => {
        if (quantity < 1) return;

        fetch("http://localhost:3400/cart/update", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cart_id, quantity })
        }).then(() => {
            setCart(cart.map(item =>
                item.cart_id === cart_id
                    ? { ...item, quantity, total_price: item.product_price * quantity }
                    : item
            ));
        });
    };

    const total = cart.reduce((sum, item) => sum + item.total_price, 0);

    const createOrder = () => {
        fetch("http://localhost:3400/cart/create-order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user_id: userId, total })
        }).then(() => {
            alert("Заказ оформлен!");
            setCart([]);
        });
    };

    return (
        <div className="cart-page">
            <h1>Корзина</h1>
            <h2>Итого: {total} ₽</h2>

            {cart.map(item => (
                <div className="cart-item" key={item.cart_id}>
                    <img
                        src={`http://localhost:3400/public/img${item.product_img_path}`}
                        alt={item.product_name}
                        className="cart-img"
                    />

                    <div className="cart-info">
                        <h3>{item.product_name}</h3>
                        <p>{item.restaurant_name}</p>
                        <p>Цена: {item.product_price} ₽</p>

                        <div className="cart-controls">
                            <button onClick={() => updateQuantity(item.cart_id, item.quantity - 1)}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.cart_id, item.quantity + 1)}>+</button>
                        </div>

                        <p>Сумма: {item.total_price} ₽</p>
                        <button onClick={() => removeItem(item.cart_id)}>Удалить</button>
                    </div>
                </div>
            ))}

            {cart.length > 0 && (
                <button className="order-btn" onClick={createOrder}>
                    Оформить заказ
                </button>
            )}
        </div>
    );
}

export default Cart;