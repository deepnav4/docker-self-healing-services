const axios = require("axios");

setInterval(async () => {
  try {
    await axios.get("http://service:3000/health");
    console.log("Service alive");
  } catch {
    console.log("Service dead");
  }
}, 5000);
