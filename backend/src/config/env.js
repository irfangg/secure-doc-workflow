import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: process.env.PORT || 5000,

  MONGO_URI:
    process.env.MONGO_URI || "mongodb://127.0.0.1:27017/secure-doc-workflow",

  REDIS_HOST: process.env.REDIS_HOST || "127.0.0.1",

  REDIS_PORT: process.env.REDIS_PORT || 6379,

  JWT_SECRET: process.env.JWT_SECRET || "super-secret-key",

  STORAGE_TYPE: process.env.STORAGE_TYPE || "local"
};