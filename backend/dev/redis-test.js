const { Queue } = require("bullmq");

const queue = new Queue("test-queue", {
  connection: {
    host: "127.0.0.1",
    port: 6379
  }
});

async function run() {
  await queue.add("test-job", { message: "Hello Queue" });
  console.log("Job added to queue");
}

run();