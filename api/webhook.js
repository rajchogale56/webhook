export default async function handler(req, res) {
  if (req.method === "POST") {
    const data = req.body;

    console.log("Cashfree Data:", data);

    if (data.payment_status === "SUCCESS") {
      console.log("Payment Successful");
    }

    return res.status(200).send("OK");
  }

  return res.status(405).send("Method Not Allowed");
}
