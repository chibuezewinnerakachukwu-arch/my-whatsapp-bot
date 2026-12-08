
const express = require("express");

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.post("/webhook", (req, res) => {
  const message = (req.body.Body || "").trim().toLowerCase();

  let reply;

  if (message === "hi" || message === "hello") {
    reply = "Hello! Welcome to my WhatsApp bot. How can I help you?";
  } else if (message === "menu") {
    reply = "WELCOME TO MY BOT\n\n1. About\n2. Services\n3. Contact owner\n\nReply with a number.";
  } else if (message === "1") {
    reply = "I am your personal WhatsApp bot!";
  } else if (message === "2") {
    reply = "Thanks for your interest in our services!";
  } else if (message === "3") {
    reply =Sorry but my administrator (winner) is not available at the moment.
You can either give him a call or you contact him later ok.";
  } else {
    reply = "Sorry, I don't understand. Type MENU to see my options.";
  }

  const safeReply = reply
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  res.type("text/xml").send(
    `<Response><Message>${safeReply}</Message></Response>`
  );
});

app.get("/", (req, res) => {
  res.send("My WhatsApp bot is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("WhatsApp bot is running!");
});
