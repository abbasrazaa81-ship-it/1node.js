const http = require("http");

http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ msg: "Fast server" }));
}).listen(3000);

// stream large file efficiently //
const fs = require("fs");

const stream = fs.createReadStream("bigfile.txt");

stream.on("data", chunk => {
  console.log(chunk.length);
});

// custon module system (mini require) //
const modules = {
  a: () => "Hello",
};

function myRequire(name) {
  return modules[name]();
}

console.log(myRequire("a"));

// cluster with load balancinng //
const cluster = require("cluster");
const os = require("os");

if (cluster.isMaster) {
  os.cpus().forEach(() => cluster.fork());
} else {
  require("http")
    .createServer((req, res) => res.end("Worker"))
    .listen(3000);
}