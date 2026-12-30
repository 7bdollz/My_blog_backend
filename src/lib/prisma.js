import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.js";
import fs from "fs";
import path from "path";

const connectionString =
  process.env.NODE_ENV === "development"
    ? process.env.DATABASE_URL
    : process.env.PROD_DB_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaPg({ connectionString });
const prodAdapter = new PrismaPg({
  connectionString,
  ssl: {
    ca: fs.readFileSync(
      path.join(import.meta.dirname, "../../certs/ca.pem"),
      "utf-8",
    ),
    rejectUnauthorized: true,
  },
});

const prisma =
  process.env.NODE_ENV === "production"
    ? new PrismaClient({ adapter: prodAdapter })
    : new PrismaClient({ adapter });

export default prisma;
