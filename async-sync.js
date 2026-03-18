const fs = require("fs");

// Sync
const data = fs.readFileSync("file.txt", "utf-8");

// Async
fs.readFile("file.txt", "utf-8", (err, data) => {});

// setTimeout (Event loop) //
setTimeout(() => console.log("Timeout"), 0);
console.log("Start");

// setlmmediate vs setTimeout //
setImmediate(() => console.log("Immediate"));
setTimeout(() => console.log("Timeout"), 0);

// Thread Pool (crypto - libuv) //
const crypto = require("crypto");

crypto.pbkdf2("pass", "salt", 100000, 64, "sha512", () => {
  console.log("Hash done");
});

// File Async (libuv) //
const fs = require("fs");

fs.readFile("file.txt", () => {
  console.log("File read");
});

// Async Queue example //
setTimeout(() => console.log("Timer"), 0);

setImmediate(() => console.log("Immediate"));

process.nextTick(() => console.log("NextTick"));

// promise + async //
async function test() {
  const data = await Promise.resolve("Done");
  console.log(data);
}
test();