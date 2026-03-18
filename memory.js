let arr = [];

setInterval(() => {
  arr.push(new Array(1000000).fill("leak"));
}, 1000);

// Debugging & profiling //
console.time("loop");

for (let i = 0; i < 1e6; i++) {}

console.timeEnd("loop");

// Non-blocking vs blocking //
// Blocking
const fs = require("fs");
fs.readFileSync("file.txt");

// Non-blocking
fs.readFile("file.txt", () => {});

//  secure random token //
const crypto = require("crypto");

const token = crypto.randomBytes(32).toString("hex");
console.log(token);

// websocket chat server //
const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });

wss.on("connection", ws => {
  ws.on("message", msg => {
    ws.send("Echo: " + msg);
  });
});