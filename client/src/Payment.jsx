import { Link, useSearchParams } from "react-router-dom";

function Payment() {
  const [searchParams] = useSearchParams();
  const redirectStatus = searchParams.get("redirect_status");
  const paymentIntent = searchParams.get("payment_intent");

  return (
    <div style={{ width: "500px", maxWidth: "90%", margin: "50px auto" }}>
      <h2>Payment</h2>
      {redirectStatus ? (
        <div style={{ marginTop: "16px" }}>
          <p>
            Status: <strong>{redirectStatus}</strong>
          </p>
          {paymentIntent && (
            <p style={{ marginTop: "8px", wordBreak: "break-all" }}>
              Payment Intent: <code>{paymentIntent}</code>
            </p>
          )}
        </div>
      ) : (
        <p style={{ marginTop: "16px" }}>
          No payment status found. Start a payment from the checkout page.
        </p>
      )}
      <div style={{ marginTop: "24px" }}>
        <Link to="/">Back to Checkout</Link>
      </div>
    </div>
  );
}

export default Payment;