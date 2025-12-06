import express from "express";
import bookRoutes from "./routes/book.routes";

const app = express();
app.use(express.json());

// Route utama
app.use("/api/books", bookRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

app.get("/", (req, res) => {
  res.send("Library API is running...");
});
