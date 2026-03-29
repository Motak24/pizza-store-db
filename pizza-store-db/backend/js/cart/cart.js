import express from 'express';
import { connection } from '../connectDB.js';

const router = express.Router();

// Получить корзину
router.get('/:userId', (req, res) => {
    const userId = req.params.userId;
    console.log("GET CART FOR USER:", userId);

    const sql = `
        SELECT 
            cart.cart_id,
            products.product_name,
            products.product_price,
            products.product_img_path,
            restaurants.restaurant_name,
            cart.quantity,
            (products.product_price * cart.quantity) AS total_price
        FROM cart
        JOIN products 
            ON cart.product_id = products.product_id 
            AND cart.restaurant_id = products.product_restaurant_id
        JOIN restaurants 
            ON restaurants.restaurant_id = cart.restaurant_id
        WHERE cart.user_id = ?
    `;

    connection.query(sql, [userId], (err, result) => {
        if (err) {
            console.log("SQL ERROR:", err);
            return res.status(500).json(err);
        }

        console.log("CART RESULT:", result);
        res.json(result);
    });
});

// Добавить товар
router.post('/add', (req, res) => {
    const { user_id, product_id, restaurant_id } = req.body;

    const checkSql = `
        SELECT * FROM cart 
        WHERE user_id = ? AND product_id = ? AND restaurant_id = ?
    `;

    connection.query(checkSql, [user_id, product_id, restaurant_id], (err, result) => {
        if (result.length > 0) {
            const updateSql = `
                UPDATE cart 
                SET quantity = quantity + 1
                WHERE user_id = ? AND product_id = ? AND restaurant_id = ?
            `;
            connection.query(updateSql, [user_id, product_id, restaurant_id], () => {
                res.send("Quantity updated");
            });
        } else {
            const insertSql = `
                INSERT INTO cart (user_id, product_id, restaurant_id, quantity)
                VALUES (?, ?, ?, 1)
            `;
            connection.query(insertSql, [user_id, product_id, restaurant_id], () => {
                res.send("Product added");
            });
        }
    });
});

// Удалить товар
router.delete('/remove/:cart_id', (req, res) => {
    const cart_id = req.params.cart_id;

    connection.query("DELETE FROM cart WHERE cart_id = ?", [cart_id], () => {
        res.send("Deleted");
    });
});

// Изменить количество
router.put('/update', (req, res) => {
    const { cart_id, quantity } = req.body;

    connection.query(
        "UPDATE cart SET quantity = ? WHERE cart_id = ?",
        [quantity, cart_id],
        () => {
            res.send("Updated");
        }
    );
});

// Очистить корзину
router.delete('/clear/:userId', (req, res) => {
    const userId = req.params.userId;

    connection.query("DELETE FROM cart WHERE user_id = ?", [userId], () => {
        res.send("Cart cleared");
    });
});

// Оформить заказ
router.post('/create-order', (req, res) => {
    const { user_id, total } = req.body;

    const createOrderSql = `
        INSERT INTO user_orders (user_id, total_amount)
        VALUES (?, ?)
    `;

    connection.query(createOrderSql, [user_id, total], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send(err);
        }

        const orderId = result.insertId;

        const insertProductsSql = `
            INSERT INTO order_compound (order_id, product_id, restaurant_id, quantity)
            SELECT ?, product_id, restaurant_id, quantity
            FROM cart
            WHERE user_id = ?
        `;

        connection.query(insertProductsSql, [orderId, user_id], (err) => {
            if (err) {
                console.log(err);
                return res.status(500).send(err);
            }

            connection.query(
                "DELETE FROM cart WHERE user_id = ?",
                [user_id],
                () => {
                    res.send("Order created");
                }
            );
        });
    });
});

export default router;