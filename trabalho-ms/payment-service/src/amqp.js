const amqp = require("amqplib");

let channel;

async function connect() {
  const connection = await amqp.connect("amqp://localhost");
  channel = await connection.createChannel();
  await channel.assertQueue("notifications");
}

async function publish(message) {
  channel.sendToQueue(
    "notifications",
    Buffer.from(JSON.stringify(message))
  );
}

module.exports = {
  connect,
  publish,
};