import { Sequelize } from "sequelize";
import "dotenv/config";

const {
  DB_NAME = "api_rest_db",
  DB_USER = "root",
  DB_PASSWORD = "",
  DB_HOST = "localhost",
  DB_DIALECT = "mysql"
} = process.env;

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  dialect: DB_DIALECT,
  logging: false
});

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexión establecida con la base de datos.");
  } catch (error) {
    console.error("❌ Error al conectar a la base de datos:", error);
    throw error;
  }
};
