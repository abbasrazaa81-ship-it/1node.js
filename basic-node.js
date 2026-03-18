//  Hello World //
console.log("Hello Node.js");

// JS on server //
console.log("Node.js running");

const os = require("os");
console.log(os.platform());

// create server //
const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Server running");
});

server.listen(3000);

// module.exports & require //
// math.js
const add = (a, b) => a + b;
module.exports = add;

// app.js
const add = require("./math");
console.log(add(2, 3));