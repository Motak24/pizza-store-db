import { connection } from "../connectDB.js"; // твой коннект к MySQL

// Регистрация
export const register = async (req, res) => {
  const { fullName, login, password, phone } = req.body;

  try {
    // Проверяем, есть ли уже такой логин
    const [existing] = await connection.promise().query(
      "SELECT * FROM users WHERE user_login = ?",
      [login]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "Пользователь уже существует" });
    }

    // ПРОСТО сохраняем пароль как есть, без bcrypt
    const [result] = await connection.promise().query(
      `INSERT INTO users 
      (user_full_name, user_login, user_password, user_phone, user_register_date) 
      VALUES (?, ?, ?, ?, CURDATE())`,
      [fullName, login, password, phone || null]
    );

    res.status(201).json({
      message: "Регистрация успешна",
      user: { id: result.insertId, login, fullName },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка сервера" });
  }
};

// Логин
export const login = async (req, res) => {
  const { login, password } = req.body;

  try {
    const [rows] = await connection.promise().query(
      "SELECT * FROM users WHERE user_login = ?",
      [login]
    );

    if (rows.length === 0) {
      return res.status(400).json({ message: "Пользователь не найден!" });
    }

    const user = rows[0];

    // ПРОСТО сравниваем текстовые пароли напрямую
    if (password !== user.user_password) {
      return res.status(400).json({ message: "Неверный пароль" });
    }

    res.json({
      message: "Вход выполнен",
      user: {
        id: user.user_id,
        fullName: user.user_full_name,
        login: user.user_login,
        phone: user.user_phone,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка сервера" });
  }
};