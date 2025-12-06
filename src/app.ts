import express from "express";
import dotenv from "dotenv";
import bookRoutes from "./routes/book.routes";
import errorHandler from "./middleware/errorHandler";
import requestId from "./middleware/requestId";

dotenv.config();

const app = express();

app.use(express.json());

// custom middleware
app.use(requestId);

// routes
app.use("/api/books", bookRoutes);

// global error handler
app.use(errorHandler);

export default app;
