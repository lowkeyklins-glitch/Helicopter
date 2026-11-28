import { NextResponse } from "next/server";
import { supabaseAdmin } from "../../../lib/supabase";

export async function POST(request: Request) {
  try {
    const { bookingId } = await request.json();

    if (!bookingId) {
      return NextResponse.json(
        { error: "Booking ID is required." },
        { status: 400 }
      );
    }

    const clientId = process.env.PAYPAL_CLIENT_ID;
    const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
    const baseUrl =
      process.env.PAYPAL_BASE_URL || "https://api-m.paypal.com";

    if (!clientId || !clientSecret) {
      return NextResponse.json(
        { error: "PayPal credentials are not configured." },
        { status: 500 }
      );
    }

    // Get the real deposit amount from Supabase.
    const { data: booking, error: bookingError } =
      await supabaseAdmin
        .from("bookings")
        .select("id, deposit_amount, payment_status")
        .eq("id", bookingId)
        .single();

    if (bookingError || !booking) {
      return NextResponse.json(
        { error: "Booking not found." },
        { status: 404 }
      );
    }

    if (booking.payment_status === "completed") {
      return NextResponse.json(
        { error: "This booking has already been paid." },
        { status: 400 }
      );
    }

    const amount = Number(booking.deposit_amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "Invalid booking deposit amount." },
        { status: 400 }
      );
    }

    // Get PayPal access token.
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
      console.error("PayPal authentication failed:", tokenData);

      return NextResponse.json(
        { error: "Could not connect to PayPal." },
        { status: 502 }
      );
    }

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      new URL(request.url).origin;

    // Create PayPal order in US dollars.
    const orderResponse = await fetch(
      `${baseUrl}/v2/checkout/orders`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          intent: "CAPTURE",
          purchase_units: [
            {
              reference_id: bookingId,
              custom_id: bookingId,
              description: "AiR Tour booking deposit",
              amount: {
                currency_code: "USD",
                value: amount.toFixed(2),
              },
            },
          ],
          application_context: {
            brand_name: "AiR Tour",
            user_action: "PAY_NOW",
            return_url: `${siteUrl}/booking/success?id=${bookingId}`,
            cancel_url: `${siteUrl}/booking/success?id=${bookingId}&payment=cancelled`,
          },
        }),
      }
    );

    const orderData = await orderResponse.json();

    if (!orderResponse.ok || !orderData.id) {
      console.error("PayPal order creation failed:", orderData);

      return NextResponse.json(
        { error: "Could not create PayPal payment." },
        { status: 502 }
      );
    }

    // Save the PayPal order ID against this booking.
    const { error: updateError } = await supabaseAdmin
      .from("bookings")
      .update({ paypal_order_id: orderData.id })
      .eq("id", bookingId);

    if (updateError) {
      console.error("Could not save PayPal order:", updateError);

      return NextResponse.json(
        { error: "Could not save payment details." },
        { status: 500 }
      );
    }

    const approvalLink = orderData.links?.find(
      (link: { rel: string; href: string }) =>
        link.rel === "approve"
    );

    if (!approvalLink) {
      return NextResponse.json(
        { error: "PayPal approval link was not returned." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      orderId: orderData.id,
      approvalUrl: approvalLink.href,
    });
  } catch (error) {
    console.error("PayPal create-order error:", error);

    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}