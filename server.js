import "dotenv/config";
import express from "express";
import routes from "./routes/index.js";
import { connectDB, sequelize } from "./config/db.js";
import "./models/index.js";

const app = express();
app.use(express.json());
app.use(routes);

const PORT = process.env.PORT || 3000;

const start = async () => {
  try {
    await connectDB();
    await sequelize.sync({ alter: true });
    app.listen(PORT, () =>
      console.log(`🚀 Servidor listo en http://localhost:${PORT}`)
    );
  } catch (error) {
    console.error("No se pudo iniciar el servidor:", error);
    process.exit(1);
  }
};

start();
