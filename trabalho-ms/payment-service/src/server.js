const express = require("express");
const amqp = require("./amqp");
const paymentRoute = require("./routes");

const app = express();
app.use(express.json());

app.post("/payments", paymentRoute);

app.listen(3000, async () => {
  await amqp.connect();
  console.log("Payment Service rodando na porta 3000");
});