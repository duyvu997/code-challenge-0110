import cors from "cors";
import express from "express";
import resourceRoutes from "./routes/resource.route";
import { setupSwagger } from "./swagger";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * @swagger
 * /:
 *   get:
 *     summary: Get API information
 *     description: Returns basic information about the API
 *     responses:
 *       200:
 *         description: API information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Express TypeScript SQLite CRUD API"
 */
app.get("/", (req, res) => {
  res.json({ message: "Express TypeScript SQLite CRUD API" });
});

app.use("/resources", resourceRoutes);

// Setup Swagger
setupSwagger(app);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "not_found" });
});

export default app;
