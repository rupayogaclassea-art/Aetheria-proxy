const express = require("express");
const request = require("request");
const app = express();

const AETHERIA_URL = "https://app--aetheria-38e502ac.base44.app";

app.use("/", (req, res) => {
  const url = AETHERIA_URL + req.url;
  req.pipe(request(url)).pipe(res);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Aetheria proxy running on port ${PORT}`);
});

