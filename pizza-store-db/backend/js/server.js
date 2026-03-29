import express        from 'express'
import cors           from 'cors'
import bodyParser     from 'body-parser'
import authRoutes from './auth/authRoutes.js'
import cartRouter from './cart/cart.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { connection } from './connectDB.js'

const app = express()
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(cors())

app.use(bodyParser.urlencoded())
app.use(bodyParser.json())

app.use(express.static(path.join(__dirname, '../public')));

app.use('/cart', cartRouter);
app.use('/auth', authRoutes)

app.get('/restaurants', (req, res) => {
  const sql = "SELECT * FROM restaurants";

  connection.query(sql, (err, results) => {
    if (err) {
      console.log(err);
      res.status(500).json({ error: "Ошибка сервера" });
    } else {
      res.json(results);
    }
  });
});

app.get('/products/:id', (req, res) => {
  const restaurantId = req.params.id;

  const sql = "SELECT * FROM products WHERE product_restaurant_id = ?";

  connection.query(sql, [restaurantId], (err, results) => {
    if (err) {
      console.log(err);
      res.status(500).json({ error: "Ошибка сервера" });
    } else {
      res.json(results);
    }
  });
});


app.get('/restaurants/:id', (req, res) => {
  const restaurantId = req.params.id;

  const sql = "SELECT * FROM restaurants WHERE restaurant_id = ?";

  connection.query(sql, [restaurantId], (err, results) => {
    if (err) {
      console.log(err);
      res.status(500).json({ error: "Ошибка сервера" });
    } else if (results.length === 0) {
      res.status(404).json({ error: "Ресторан не найден" });
    } else {
      res.json(results[0]); // возвращаем один объект, а не массив
    }
  });
});

app.get('/foods/:id', (req, res) => {
  const restaurantId = req.params.product_id;

  const sql = "SELECT * FROM products WHERE product_restaurant_id = ?";

  connection.query(sql, [restaurantId], (err, results) => {
    if (err) {
      console.log(err);
      res.status(500).json({ error: "Ошибка сервера" });
    } else {
      res.json(results);
    }
  });
});


app.listen(3400, function () {
  console.log('web server listening on port 3400')
})