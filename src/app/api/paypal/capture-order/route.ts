import { NextResponse } from "next/server";
import { supabaseAdmin } from "../../../lib/supabase";

export async function POST(request: Request) {
  try {
    const { bookingId, orderId } = await request.json();

    if (!bookingId || !orderId) {
      return NextResponse.json(
        { error: "Booking ID and PayPal order ID are required." },
        { status: 400 }
      );
    }

    const clientId = process.env.PAYPAL_CLIENT_ID;
    const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
    const baseUrl =
      process.env.PAYPAL_BASE_URL || "https://api-m.paypal.com";

    if (!clientId || !clientSecret) {
      return NextResponse.json(
        { error: "PayPal credentials are missing." },
        { status: 500 }
      );
    }

    // Find booking
    const { data: booking, error: bookingError } =
      await supabaseAdmin
        .from("bookings")
        .select("id, deposit_amount, paypal_order_id, payment_status")
        .eq("id", bookingId)
        .single();

    if (bookingError || !booking) {
      return NextResponse.json(
        { error: "Booking not found." },
        { status: 404 }
      );
    }

    // Verify that this order belongs to this booking
    if (booking.paypal_order_id !== orderId) {
      return NextResponse.json(
        { error: "PayPal order does not match this booking." },
        { status: 400 }
      );
    }

    if (booking.payment_status === "completed") {
      return NextResponse.json(
        { error: "This booking has already been paid." },
        { status: 400 }
      );
    }

    // Get PayPal access token
    const auth = Buffer.from(
      `${clientId}:${clientSecret}`
    ).toString("base64");

    const tokenResponse = await fetch(
      `${baseUrl}/v1/oauth2/token`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: "grant_type=client_credentials",
      }
    );

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.access_token) {
      console.error("PayPal authentication error:", tokenData);

      return NextResponse.json(
        { error: "PayPal authentication failed." },
        { status: 502 }
      );
    }

    // Capture PayPal order
    const captureResponse = await fetch(
      `${baseUrl}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const captureData = await captureResponse.json();

    if (!captureResponse.ok) {
      console.error("PayPal capture error:", captureData);

      return NextResponse.json(
        { error: "PayPal payment could not be captured." },
        { status: 502 }
      );
    }

    // Verify payment status, amount and currency
    const capture = captureData.purchase_units?.[0]?.payments?.captures?.[0];

    const expectedAmount = Number(booking.deposit_amount).toFixed(2);

    if (
      captureData.status !== "COMPLETED" ||
      capture?.status !== "COMPLETED" ||
      capture?.amount?.currency_code !== "USD" ||
      capture?.amount?.value !== expectedAmount
    ) {
      return NextResponse.json(
        { error: "PayPal payment could not be verified." },
        { status: 400 }
      );
    }

    // Update booking only after verified payment
    const { error: updateError } = await supabaseAdmin
      .from("bookings")
      .update({
        payment_status: "completed",
        booking_status: "confirmed",
      })
      .eq("id", bookingId)
      .eq("paypal_order_id", orderId)
      .eq("payment_status", "pending");

    if (updateError) {
      console.error("Supabase payment update error:", updateError);

      return NextResponse.json(
        { error: "Payment received but booking update failed. Contact support." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Payment completed successfully.",
      bookingId,
      amountPaid: expectedAmount,
      currency: "USD",
    });

  } catch (error) {
    console.error("PayPal capture API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while verifying payment." },
      { status: 500 }
    );
  }
}