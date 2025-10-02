import cors from "cors";
import express from "express";
import resourceRoutes from "./routes/resource.route";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ message: "Express TypeScript SQLite CRUD API" });
});

app.use("/resources", resourceRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "not_found" });
});

export default app;
