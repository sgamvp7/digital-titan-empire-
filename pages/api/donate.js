import paypal from "@paypal/checkout-server-sdk";

const environment = new paypal.core.LiveEnvironment(
  process.env.PAYPAL_CLIENT_ID,
  process.env.PAYPAL_CLIENT_SECRET
);
const client = new paypal.core.PayPalHttpClient(environment);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { amount } = req.body;

  const request = new paypal.orders.OrdersCreateRequest();
  request.prefer("return=representation");
  request.requestBody({
    intent: "CAPTURE",
    purchase_units: [
      {
        amount: {
          currency_code: "USD",
          value: amount,
        },
        description: "Support the Digital Titan Empire",
      },
    ],
    application_context: {
      return_url: `${process.env.HOST_URL}/donate-success`,
      cancel_url: `${process.env.HOST_URL}/donate-cancel`,
    },
  });

  try {
    const order = await client.execute(request);
    const approveLink = order.result.links.find((link) => link.rel === "approve");
    if (!approveLink) {
      return res.status(500).json({ error: "No approval URL found" });
    }
    res.status(200).json({ url: approveLink.href });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Payment creation failed" });
  }
}
