await User.create({ name: "Abbas" });

// Read Data //
const users = await User.find();

// update //
await User.findByIdAndUpdate(id, { name: "Ali" });

// Delete //
await User.findByIdAndDelete(id);

// streams //
const fs = require("fs");

const read = fs.createReadStream("file.txt");
const write = fs.createWriteStream("copy.txt");

read.pipe(write);

// Worker Threads //
const { Worker } = require("worker_threads");

new Worker("./worker.js");

// Cluster (Multi-core) //

const cluster = require("cluster");
const os = require("os");

if (cluster.isMaster) {
  os.cpus().forEach(() => cluster.fork());
} else {
  require("./server");
}