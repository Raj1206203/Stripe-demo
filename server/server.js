require('dotenv').config();
const express = require('express');

const port = process.env.PORT || 5000;
const Stripe = require('stripe');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

if (!process.env.STRIPE_SECRET_KEY) {
    console.error("Missing STRIPE_SECRET_KEY in environment");
    process.exit(1);
}

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

app.get('/', (req, res) => {
    res.send({ status: 'ok', message: 'Stripe demo server is running' });
});

app.post('/create-payment-intent', async (req, res) => {
    try {
        console.log(req.body);
        const { amount } = req.body || {};

        if (!Number.isInteger(amount) || amount <= 0) {
            return res.status(400).send({
                err: "Invalid amount: must be a positive integer in cents",
            });
        }

        const customer = await stripe.customers.create({
            name: "Raj Patel",
            email: "raj.ptl.120603@gmail.com",
            address: {
                line1: "Changa",
                city: "gandevi",
                state: "Gujarat",
                postal_code: "396360",
                country: "IN",
            },
        });

        const paymentAmount = await stripe.paymentIntents.create({
            amount: amount,
            currency: 'usd',
            customer: customer.id,
            description: "Purchase of react course", // Required of Indian Stripe Accounts
            automatic_payment_methods: {
                enabled: true,
            },
        });

        return res.send({
            clientSecret: paymentAmount.client_secret,
        });

    } catch (error) {
        console.error("Payment intent creation error:", error);
        return res.status(500).send({
            err: error.message
        });
    }
});

app.listen(port, (err) => {
    if (err) {
        console.log("something is wrong", err);
        return false;
    }
    console.log("server is running on port:", port);
});