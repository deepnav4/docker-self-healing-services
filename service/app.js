const express = require("express");
const app = express();

app.get("/health", (req, res) => {
  res.send("OK");
});

// Random crash
setInterval(() => {
  if (Math.random() < 0.3) {
    console.log("Service crashed");
    process.exit(1);
  }
}, 5000);

app.listen(3000, () => {
  console.log("Service running");
});
