const bcrypt = require("bcrypt");
const pool = require("../db");

async function authRoutes(fastify, options) {

  // Signup
  fastify.post("/signup", async (req, reply) => {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    try {
      await pool.query(
        "INSERT INTO users (name, email, password) VALUES ($1,$2,$3)",
        [name, email, hashedPassword]
      );
      reply.send({ message: "User registered successfully" });
    } catch (err) {
      reply.code(400).send({ error: "Email already exists" });
    }
  });

  // Login
  fastify.post("/login", async (req, reply) => {
    const { email, password } = req.body;

    const userRes = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (userRes.rows.length === 0) {
      return reply.code(401).send({ error: "Invalid email or password" });
    }

    const user = userRes.rows[0];
    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return reply.code(401).send({ error: "Invalid email or password" });
    }

    const token = fastify.jwt.sign({ id: user.id, email: user.email });

    reply.send({ token });
  });
}

module.exports = authRoutes;
