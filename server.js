const express = require("express");

const app = express();

const cors = require("cors");

const PORT = process.env.PORT || 3000;

app.use(cors()); // 👈 Allow frontend requests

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
let ourQuoteNumber;

setInterval(() => {
  (function () {
  ourQuoteNumber = Math.floor(Math.random() * 10) + 1;
})();
}, 1);

// Route
app.get("/", (req, res) => {
  res.json([quotesPeti[ourQuoteNumber]]);
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
