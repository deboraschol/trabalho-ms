const pool = require("./db");
const amqp = require("./amqp");

module.exports = async (req, res) => {
  const { amount } = req.body;

  // 1. Salva pagamento como PENDENTE
  const result = await pool.query(
    "INSERT INTO transactions (amount, status) VALUES ($1, $2) RETURNING *",
    [amount, "PENDENTE"]
  );

  const transaction = result.rows[0];

  // 2. Envia notificação de recebimento
  await amqp.publish({
    type: "PAYMENT_RECEIVED",
    transactionId: transaction.id,
  });

  // 3. Simula processamento do pagamento
  setTimeout(async () => {
    await pool.query(
      "UPDATE transactions SET status = $1 WHERE id = $2",
      ["SUCESSO", transaction.id]
    );

    // 4. Envia notificação de confirmação
    await amqp.publish({
      type: "PAYMENT_CONFIRMED",
      transactionId: transaction.id,
    });
  }, 3000);

  res.json({
    message: "Pagamento recebido",
    transaction,
  });
};
``
