console.log("1");

setTimeout(() => console.log("2"), 0);

Promise.resolve().then(() => console.log("3"));

console.log("4");

// process & Memory //
console.log(process.pid);
console.log(process.memoryUsage());

// Express server //
const express = require("express");
const app = express();

app.get("/", (req, res) => res.send("Hello API"));

app.listen(3000);