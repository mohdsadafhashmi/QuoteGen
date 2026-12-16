const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigin = process.env.CORS_ORIGIN;

app.use(
  cors(
    allowedOrigin
      ? {
          origin: allowedOrigin.split(",").map((origin) => origin.trim()),
        }
      : undefined,
  ),
);
app.disable("x-powered-by");

const quotesPeti = [
  {
    quote: `Born unlucky, still dreaming big 😂`,
  },
  {
    quote: `Fell in love, got grounded instead 😂`,
  },
  {
    quote: `Promised forever, cursed me tomorrow 😂`,
  },
  {
    quote: `Love ruined my grades, Dad ruined my peace 😂`,
  },
  {
    quote: `Gave my heart cheap, got heartbreak premium 😂`,
  },
  {
    quote: `Even my samosa has trust issues 😂`,
  },
  {
    quote: `Attitude high, bank balance low 😂`,
  },
  {
    quote: `Found my crush, got called brother 😂`,
  },
  {
    quote: `Went looking for love, found a clown 😂`,
  },
  {
    quote: `Dreaming of a wife, sleeping with a pillow 😂`,
  },
];

// Route
app.get("/", (req, res) => {
  const quote = quotesPeti[Math.floor(Math.random() * quotesPeti.length)];
  res.json([quote]);
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

// Start server
const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});

const shutdown = (signal) => {
  console.log(`${signal} received; shutting down`);
  server.close((error) => {
    if (error) {
      console.error(error);
      process.exit(1);
    }
    process.exit(0);
  });

  setTimeout(() => process.exit(1), 10_000).unref();
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
