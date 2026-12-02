const path = require("node:path");
const express = require("express");
const dotenv = require("dotenv");
const { paisesRouter, provinciasRouter } = require("./presentation/routes");

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3000);
const indexPath = path.resolve(__dirname, "..", "index.html");

app.use(express.json());
app.get("/", (req, res) => {
  res.sendFile(indexPath);
});
app.use("/api/paises", paisesRouter);
app.use("/api/provincias", provinciasRouter);

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = Number.isInteger(err.statusCode)
    ? err.statusCode
    : Number.isInteger(err.status)
      ? err.status
      : 500;
  if (statusCode >= 500) {
    console.error(err);
  }
  res.status(statusCode).json({
    error: statusCode >= 500
      ? "Ocurrió un error interno del servidor."
      : err.message
  });
});

app.listen(port, () => {
  console.log(`Servidor disponible en http://localhost:${port}`);
});
