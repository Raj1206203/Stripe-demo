import { useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";
import CheckoutForm from "./CheckoutForm.jsx";

const stripePromise = loadStripe(
  "pk_test_51UfCbW61jUAhmaDZybY7A1oQcTYh2tJZG50Ik8ICSf9SK6GfizXtqghrITZQocRppgpo7gRH2AC1Q2gcnE0iL0uy00IOCRA2RH",
);

function App() {
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(
        "http://localhost:5000/create-payment-intent",
        { amount: 500 },
      );
      setClientSecret(res.data.clientSecret);
    } catch (err) {
      console.error("Something went wrong", err);
      setError(
        err.response?.data?.err || err.message || "Failed to initialize payment",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: "700px", maxWidth: "90%", margin: "50px auto" }}>
      <h1>Stripe Payment Gateway</h1>
      {clientSecret === "" ? (
        <div>
          <button
            onClick={handlePayment}
            disabled={loading}
            style={{ padding: "20px 20px", cursor: "pointer" }}
          >
            {loading ? "Loading..." : "Checkout ($5.00)"}
          </button>
          {error && (
            <p style={{ color: "crimson", marginTop: "12px" }}>{error}</p>
          )}
        </div>
      ) : (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm />
        </Elements>
      )}
    </div>
  );
}

export default App;
