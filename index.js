
const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("My WhatsApp Bot is running!");
});

app.post("/webhook", (req, res) => {
  const body = req.body;

  if (body.object) {
    console.log("WhatsApp message received:", JSON.stringify(body));
    return res.sendStatus(200);
  }

  res.sendStatus(404);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Bot running on port ${PORT}`);
});
