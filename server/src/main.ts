import "./env.ts";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import authRouter from "./routes/authRouter.ts";
import userRouter from "./routes/userRouter.ts";
import ErrorsMiddleware from "./middlewares/errors-middleware.ts";
import todoRouter from "./routes/todoRouter.ts";
import swaggerUi from "swagger-ui-express";
import {__dirname, PORT} from "./constants/index.ts";
import swaggerJsdoc from "swagger-jsdoc";
import settingsRouter from "./routes/settingsRouter.ts";
import languageRouter from "./routes/languageRouter.ts";
import path from "node:path";
import todoGroupRouter from "./routes/todoGroupRouter.ts";

const app = express();

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "TodoDay",
      version: "1.0.0",
    },
    servers: [
      {
        url: process.env.API_URL,
      },
    ],
  },
  apis: ["./src/controllers/*.ts"],
};

const openapiSpecification = swaggerJsdoc(options);

app.use(
  cors({
    credentials: true,
    origin: [
      "http://localhost:4000",
      "http://localhost:5173",
    ],
  }),
);

app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(express.static(path.resolve(__dirname, "..", "..", "uploads/avatars")));
app.use("/document", swaggerUi.serve, swaggerUi.setup(openapiSpecification));
app.use("/auth", authRouter);
app.use(userRouter);
app.use(todoRouter);
app.use(todoGroupRouter);
app.use(settingsRouter);
app.use(languageRouter);
app.use(ErrorsMiddleware);

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB || "");
    app.listen(PORT, () => {
      console.log(`app started in ${PORT} port`);
    });
  } catch (e) {
    console.log(e);
  }
};

start();
