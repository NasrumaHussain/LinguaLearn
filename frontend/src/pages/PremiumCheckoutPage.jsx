
import { useState } from "react";
import "./PremiumCheckoutPage.css";

function PremiumCheckoutPage({ onBack, onPaymentSuccess }) {
    const [paymentMethod, setPaymentMethod] = useState("card");
    const [cardName, setCardName] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");
    const [paymentComplete, setPaymentComplete] = useState(() => {
        return localStorage.getItem("lingualearn-demo-payment-complete") === "true";
    });
    const [error, setError] = useState("");

    function handlePayment(event) {
        event.preventDefault();
        setError("");

        if (paymentMethod === "card") {
            const digits = cardNumber.replace(/\s/g, "");
            const [month, year] = expiry.split("/").map(Number);

            if (
                !cardName.trim() ||
                digits.length !== 16 ||
                !/^\d{2}\/\d{2}$/.test(expiry) ||
                month < 1 ||
                month > 12 ||
                !/^\d{3,4}$/.test(cvv)
            ) {
                setError("Please enter valid demo card details.");
                return;
            }
        }

        // Demo transaction only. No payment is processed.
        localStorage.setItem("lingualearn-demo-payment-complete", "true");
        setPaymentComplete(true);
    }

    function finishPayment() {
        localStorage.removeItem("lingualearn-demo-payment-complete");
        onPaymentSuccess();
    }

    function handleBack() {
        localStorage.removeItem("lingualearn-demo-payment-complete");
        setPaymentComplete(false);
        onBack();
    }

    if (paymentComplete) {
        return (
            <div className="premium-checkout">
                <div className="checkout-success">
                    <div className="success-icon">✓</div>
                    <h1>Welcome to Premium!</h1>
                    <p>Your demo checkout was successful.</p>
                    <p className="success-plan">
                        LinguaLearn Premium · $4.99/month
                    </p>
                    <button onClick={finishPayment}>
                        Continue to LinguaLearn
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="premium-checkout">
            <button className="checkout-back" onClick={handleBack}>
                ← Back
            </button>

            <div className="checkout-container">
                <div className="checkout-heading">
                    <span className="premium-label">LINGUALEARN PREMIUM</span>
                    <h1>Complete Your Upgrade</h1>
                    <p>Unlock your full language-learning experience.</p>
                </div>

                <div className="checkout-grid">
                    <div className="checkout-form-card">
                        <h2>Payment Method</h2>

                        <div className="payment-methods">
                            <button
                                type="button"
                                className={paymentMethod === "card" ? "payment-option active" : "payment-option"}
                                onClick={() => setPaymentMethod("card")}
                            >
                                💳 Credit / Debit Card
                            </button>

                            <button
                                type="button"
                                className={paymentMethod === "bank" ? "payment-option active" : "payment-option"}
                                onClick={() => setPaymentMethod("bank")}
                            >
                                🏦 Bank Transfer
                            </button>
                        </div>

                        <form onSubmit={handlePayment}>
                            {paymentMethod === "card" ? (
                                <>
                                    <label>Cardholder Name</label>
                                    <input
                                        type="text"
                                        placeholder="Name on card"
                                        value={cardName}
                                        onChange={(e) => setCardName(e.target.value)}
                                    />

                                    <label>Card Number</label>
                                    <input
                                        type="text"
                                        placeholder="1234 5678 9012 3456"
                                        maxLength="19"
                                        value={cardNumber}
                                        onChange={(e) => setCardNumber(
                                            e.target.value.replace(/\D/g, "")
                                                .slice(0, 16)
                                                .replace(/(.{4})/g, "$1 ")
                                                .trim()
                                        )}
                                    />

                                    <div className="card-details-row">
                                        <div>
                                            <label>Expiry Date</label>
                                            <input
                                                type="text"
                                                placeholder="MM/YY"
                                                maxLength="5"
                                                value={expiry}
                                                onChange={(e) => setExpiry(e.target.value)}
                                            />
                                        </div>

                                        <div>
                                            <label>CVV</label>
                                            <input
                                                type="password"
                                                placeholder="123"
                                                maxLength="4"
                                                value={cvv}
                                                onChange={(e) => setCvv(
                                                    e.target.value.replace(/\D/g, "")
                                                )}
                                            />
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="bank-demo-info">
                                    <h3>Bank Transfer</h3>
                                    <p>
                                        In a real checkout, you would be redirected
                                        to a supported bank payment provider.
                                    </p>
                                    <p>
                                        For this demonstration, no bank account
                                        information or transfer is required.
                                    </p>
                                </div>
                            )}

                            {error && <p className="checkout-error">{error}</p>}

                            <button className="pay-button" type="submit">
                                Complete Demo Payment · $4.99
                            </button>
                        </form>

                        <p className="demo-notice">
                            Demo checkout only. No real payment will be processed.
                            Do not enter real card or bank details.
                        </p>
                    </div>

                    <div className="checkout-summary">
                        <h2>Order Summary</h2>

                        <div className="summary-premium-icon">✦</div>
                        <h3>LinguaLearn Premium</h3>
                        <p>Monthly subscription</p>

                        <ul>
                            <li>Full reading mock tests</li>
                            <li>Full writing mock tests</li>
                            <li>Premium learning access</li>
                        </ul>

                        <div className="summary-total">
                            <span>Total</span>
                            <strong>$4.99 / month</strong>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PremiumCheckoutPage;
