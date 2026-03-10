import { registerUser, loginUser } from "../services/authService.js";

export async function register(req, res) {
  try {
    const user = await registerUser(req.body);

    res.json({
      message: "User registered",
      user
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    const result = await loginUser(email, password);

    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}