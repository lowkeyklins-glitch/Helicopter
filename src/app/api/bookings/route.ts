import { NextResponse } from "next/server";
import { supabaseAdmin } from "../../../../lib/supabase";

const tours = {
  "Miami Discovery": 800,
  "Adventure Experience": 1600,
  "The Ultimate Experience": 2234,
} as const;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      customer_name,
      customer_email,
      customer_phone,
      tour_name,
      tour_date,
      number_of_passengers,
      notes,
    } = body;

    // Validate customer details
    if (
      typeof customer_name !== "string" ||
      !customer_name.trim() ||
      typeof customer_email !== "string" ||
      !customer_email.trim() ||
      typeof customer_phone !== "string" ||
      !customer_phone.trim()
    ) {
      return NextResponse.json(
        { error: "Please provide valid customer details." },
        { status: 400 }
      );
    }

    // Validate selected tour
    if (
      typeof tour_name !== "string" ||
      !Object.prototype.hasOwnProperty.call(tours, tour_name)
    ) {
      return NextResponse.json(
        { error: "Invalid tour selected." },
        { status: 400 }
      );
    }

    // Validate passengers
    if (
      !Number.isInteger(number_of_passengers) ||
      number_of_passengers < 1 ||
      number_of_passengers > 6
    ) {
      return NextResponse.json(
        { error: "Passenger count must be between 1 and 6." },
        { status: 400 }
      );
    }

    // Validate flight date
    if (
      typeof tour_date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(tour_date)
    ) {
      return NextResponse.json(
        { error: "Please provide a valid flight date." },
        { status: 400 }
      );
    }

    const [year, month, day] = tour_date.split("-").map(Number);

    const selectedDate = new Date(
      Date.UTC(year, month - 1, day)
    );

    if (
      selectedDate.getUTCFullYear() !== year ||
      selectedDate.getUTCMonth() !== month - 1 ||
      selectedDate.getUTCDate() !== day
    ) {
      return NextResponse.json(
        { error: "Invalid calendar date." },
        { status: 400 }
      );
    }

    const now = new Date();

    const todayUTC = Date.UTC(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );

    if (selectedDate.getTime() < todayUTC) {
      return NextResponse.json(
        { error: "Flight date cannot be in the past." },
        { status: 400 }
      );
    }

    // Calculate booking prices
    const pricePerPerson =
      tours[tour_name as keyof typeof tours];

    const totalPrice =
      pricePerPerson * number_of_passengers;

    const depositAmount = totalPrice * 0.5;
    const remainingBalance = totalPrice - depositAmount;

    const cleanNotes =
      typeof notes === "string"
        ? notes.trim().slice(0, 1000)
        : "";

    // Save booking to Supabase
    const { data, error } = await supabaseAdmin
      .from("bookings")
      .insert({
        customer_name: customer_name.trim(),
        customer_email: customer_email.trim().toLowerCase(),
        customer_phone: customer_phone.trim(),

        tour_name,
        tour_date,
        travel_date: tour_date,

        number_of_passengers,
        passengers: number_of_passengers,

        total_price: totalPrice,
        total_amount: totalPrice,

        deposit_amount: depositAmount,
        remaining_balance: remainingBalance,

        booking_status: "pending",
        payment_status: "pending",

        paypal_order_id: null,
        notes: cleanNotes,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Supabase booking error:", error);

      return NextResponse.json(
        {
          error: "Unable to save your booking. Please try again.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: "Booking saved successfully.",
        bookingId: data.id,
        totalPrice,
        depositAmount,
        remainingBalance,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Booking API error:", error);

    return NextResponse.json(
      {
        error: "Something went wrong while processing your booking.",
      },
      { status: 500 }
    );
  }
}
