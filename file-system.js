const fs = require("fs");

// Create welcome.txt with "Hello Node"
fs.writeFileSync("welcome.txt", "Hello Node");

// Read and log the contents of welcome.txt
const data = fs.readFileSync("welcome.txt", "utf8");
console.log(data);
