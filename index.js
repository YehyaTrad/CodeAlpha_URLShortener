const express = require("express");
const mongoose = require("mongoose");
const shortid = require("shortid");
const Url = require("./models/Url");

const app = express();
app.use(express.json());

// ✅ CONNECT TO MONGODB ATLAS (PASTE YOUR REAL DETAILS)
mongoose.connect(
    "mongodb+srv://admin:yehyadb@cluster0.klbzdon.mongodb.net/urlshortener?retryWrites=true"

)
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));

app.post("/shorten", async (req, res) => {
  const shortCode = shortid.generate();

  const newUrl = new Url({
    originalUrl: req.body.originalUrl,
    shortCode
  });

  await newUrl.save();

  res.json({
    shortUrl: `http://localhost:3000/${shortCode}`
  });
});

app.get("/:code", async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });

  if (url) {
    res.redirect(url.originalUrl);
  } else {
    res.status(404).send("URL not found");
  }
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
