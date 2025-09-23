require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const fileUpload = require("express-fileupload");
const db = require("./server/config/db");
const env = require("./server/config/env");
const router = require("./server/router/index");

const app = express();

// LOG
app.use(morgan("combined"));

// === PENTING: naikin limit body ===
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Kalau memang perlu upload file; kalau tidak, kamu bisa comment baris ini
app.use(
  fileUpload({
    limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
    abortOnLimit: true,
  })
);

// CORS sederhana
app.use((req, res, next) => {
  // Jangan paksa Content-Type untuk semua response
  // res.header("Content-Type", "application/json");

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Authorization, Accept"
  );
  // Preflight cepat
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// Healthcheck
app.get("/", (req, res) => {
  res.status(200).send("WS IS RUNNING");
});

// Router kamu (pastikan di router ada endpoint bulk, mis. POST /pasien/bulk)
router(app, db);

const PORT = 9980;

db.sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log("Server listening on port:", PORT);
  });
});
