import express from "express";
import dotenv from "dotenv";
import dobrarRoutes from "./routes/dobrar.js";
import errorHandler from "./middlewares/errorHandler.js";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Rotas
app.use("/dobrar", dobrarRoutes);

// Middleware de erro
app.use(errorHandler);

// Iniciar servidor
if (process.env.NODE_ENV !== "test") {
  app.listen(port, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${port}`);
  });
}

export default app;
