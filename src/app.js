import express, { urlencoded } from "express";
import session from "express-session";
import { PrismaSessionStore } from "@quixo3/prisma-session-store";
import errorHandler from "./middlewares/error_handler.js";
import indexRouter from "./routers/index_route.js";
import cookieParser from "cookie-parser";
import prisma from "./lib/prisma.js";
import passport from "./configs/passport.js";
import cors from "cors";

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000",
  "https://my-blog-frontend.ibehsuccess06.workers.dev/",
  "https://my-blog-user-frontend.ibehsuccess06.workers.dev/",
];
const localOriginPattern = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow tools like Postman or server-to-server requests
      const isAllowedLocalOrigin =
        process.env.NODE_ENV !== "production" &&
        localOriginPattern.test(origin || "");

      if (!origin || allowedOrigins.includes(origin) || isAllowedLocalOrigin) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true, // Needed for express-session cookies
  }),
);

app.use(cookieParser());
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use(
  session({
    secret: process.env.SESSION_SECRET || "default-secret",
    resave: false,
    saveUninitialized: false,
    store: new PrismaSessionStore(prisma, {
      checkPeriod: 2 * 60 * 1000,
    }),
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
    },
  }),
);
app.use(passport.initialize());
app.use(passport.session());

app.use("/myblogapi/v1", indexRouter);

app.use(errorHandler);

export default app;
