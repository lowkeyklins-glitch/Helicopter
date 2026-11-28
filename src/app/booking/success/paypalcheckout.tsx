"use client";

import { useEffect, useState } from "react";

export default function PayPalCheckout({
  bookingId,
}: {
  bookingId: string;
}) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [paid, setPaid] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get("token");

    if (!orderId || !bookingId) return;

    let cancelled = false;

    async function capturePayment() {
      setLoading(true);
      setMessage("Verifying your PayPal payment...");

      try {
        const response = await fetch("/api/paypal/capture-order", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            bookingId,
            orderId,
          }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Payment verification failed.");
        }

        if (!cancelled) {
          setPaid(true);
          setMessage("Your deposit has been successfully paid!");
          window.history.replaceState(
            {},
            "",
            `/booking/success?id=${encodeURIComponent(bookingId)}`
          );
        }
      } catch (error) {
        if (!cancelled) {
          setMessage(
            error instanceof Error
              ? error.message
              : "Payment verification failed."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    capturePayment();

    return () => {
      cancelled = true;
    };
  }, [bookingId]);

  async function handlePayment() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/paypal/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ bookingId }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to start PayPal payment.");
      }

      window.location.href = result.approvalUrl;
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to start payment."
      );
      setLoading(false);
    }
  }

  return (
    <div className="mb-8">
      {paid ? (
        <div className="rounded-lg border border-green-500/40 bg-green-500/10 p-5 text-green-300">
          ✓ {message}
        </div>
      ) : (
        <>
          <button
            type="button"
            onClick={handlePayment}
            disabled={loading || !bookingId}
            className="w-full rounded-lg bg-[#ffc439] px-7 py-4 font-bold text-[#102033] transition hover:bg-[#f5b800] disabled:opacity-60"
          >
            {loading ? "PLEASE WAIT..." : "PAY DEPOSIT WITH PAYPAL"}
          </button>

          {message && (
            <p role="alert" className="mt-4 text-sm text-yellow-300">
              {message}
            </p>
          )}
        </>
      )}
    </div>
  );
}