"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const tours = [
  {
    id: "miami-discovery",
    name: "Miami Discovery",
    duration: "1 Hour 15 Minutes",
    price: 800,
  },
  {
    id: "adventure-experience",
    name: "Adventure Experience",
    duration: "2 hour 15 Minutes",
    price: 1600,
  },
  {
    id: "ultimate-exeperience",
    name: "The Ultimate Experience",
    duration: "3 hours 15 minutes",
    price: 2234,
  },
];

function BookingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const requestedTour = searchParams.get("tour");

  const initialTour =
    tours.find((tour) => tour.id === requestedTour) || tours[0];

  const [selectedTour, setSelectedTour] = useState(initialTour.id);
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const tour = tours.find((item) => item.id === selectedTour)!;

  const total = tour.price * passengers;
  const deposit = total * 0.5;
  const balance = total - deposit;

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer_name: name,
          customer_email: email,
          customer_phone: phone,
          tour_name: tour.name,
          tour_date: date,
          number_of_passengers: passengers,
          notes,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to submit your booking."
        );
      }

      router.push(
        `/booking/success?id=${encodeURIComponent(result.bookingId)}`
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#f7f6f2] text-[#102033]">

      {/* HEADER */}
      <header className="bg-[#071321] px-4 py-5 text-white sm:px-6 sm:py-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">

          <a
            href="/"
            className="text-xl font-semibold tracking-[0.15em] sm:text-2xl sm:tracking-[0.2em]"
          >
            AiR <span className="text-[#d8b879]">TOUR</span>
          </a>

          <a
            href="/tours"
            className="text-xs text-[#d8b879] sm:text-sm"
          >
            Explore Tours
          </a>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-[#0b1b2c] px-4 py-14 text-center text-white sm:px-6 sm:py-20">

        <p className="text-[10px] tracking-[0.3em] text-[#d8b879] sm:text-xs sm:tracking-[0.4em]">
          YOUR FLORIDIAN ADVENTURE
        </p>

        <h1 className="mt-5 text-3xl font-light sm:text-5xl md:text-6xl">
          Reserve Your Experience
        </h1>

        <p className="mt-4 text-sm text-white/60 sm:mt-5">
          Complete your booking details below.
        </p>

      </section>

      {/* BOOKING FORM */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)] lg:gap-10 lg:px-8 lg:py-16"
      >

        {/* LEFT SIDE */}
        <div className="min-w-0 space-y-8">

          {/* STEP 01 */}
          <section className="min-w-0 bg-white p-5 shadow-sm sm:p-8 md:p-10">

            <p className="text-xs tracking-[0.3em] text-[#a8874d]">
              STEP 01
            </p>

            <h2 className="mt-3 text-2xl font-serif sm:text-3xl">
              Choose Your Experience
            </h2>

            <label className="mt-8 block text-sm font-semibold">
              Helicopter Tour
            </label>

            <select
              value={selectedTour}
              onChange={(event) =>
                setSelectedTour(event.target.value)
              }
              className="mt-3 block w-full min-w-0 border border-gray-300 bg-white p-4 text-sm outline-none focus:border-[#a8874d]"
            >
              {tours.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} — ${item.price} per person
                </option>
              ))}
            </select>

            <p className="mt-3 text-sm text-gray-500">
              Flight duration: {tour.duration}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">

              <div className="min-w-0">

                <label className="block text-sm font-semibold">
                  Preferred Flight Date
                </label>

                <input
                  type="date"
                  required
                  min={new Date().toLocaleDateString("en-CA")}
                  value={date}
                  onChange={(event) =>
                    setDate(event.target.value)
                  }
                  className="mt-3 block w-full min-w-0 border border-gray-300 p-4 text-sm"
                />

              </div>

              <div className="min-w-0">

                <label className="block text-sm font-semibold">
                  Number of Passengers
                </label>

                <select
                  value={passengers}
                  onChange={(event) =>
                    setPassengers(Number(event.target.value))
                  }
                  className="mt-3 block w-full min-w-0 border border-gray-300 bg-white p-4 text-sm"
                >
                  {[1, 2, 3, 4, 5, 6].map((number) => (
                    <option key={number} value={number}>
                      {number}{" "}
                      {number === 1 ? "Passenger" : "Passengers"}
                    </option>
                  ))}
                </select>

              </div>

            </div>

          </section>

          {/* STEP 02 */}
          <section className="min-w-0 bg-white p-5 shadow-sm sm:p-8 md:p-10">

            <p className="text-xs tracking-[0.3em] text-[#a8874d]">
              STEP 02
            </p>

            <h2 className="mt-3 text-2xl font-serif sm:text-3xl">
              Passenger Information
            </h2>

            <div className="mt-8 space-y-6">

              <div>

                <label className="block text-sm font-semibold">
                  Full Name
                </label>

                <input
                  required
                  value={name}
                  onChange={(event) =>
                    setName(event.target.value)
                  }
                  placeholder="Your full name"
                  className="mt-3 block w-full min-w-0 border border-gray-300 p-4 text-sm"
                />

              </div>

              <div>

                <label className="block text-sm font-semibold">
                  Email Address
                </label>

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  placeholder="you@example.com"
                  className="mt-3 block w-full min-w-0 border border-gray-300 p-4 text-sm"
                />

              </div>

              <div>

                <label className="block text-sm font-semibold">
                  Phone Number
                </label>

                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(event) =>
                    setPhone(event.target.value)
                  }
                  placeholder="+1 000 000 0000"
                  className="mt-3 block w-full min-w-0 border border-gray-300 p-4 text-sm"
                />

              </div>

              <div>

                <label className="block text-sm font-semibold">
                  Additional Information (Optional)
                </label>

                <textarea
                  value={notes}
                  onChange={(event) =>
                    setNotes(event.target.value)
                  }
                  rows={3}
                  placeholder="Any special requests..."
                  className="mt-3 block w-full min-w-0 border border-gray-300 p-4 text-sm"
                />

              </div>

            </div>

          </section>

        </div>

        {/* RIGHT SIDE - RESERVATION SUMMARY */}
        <aside className="h-fit w-full min-w-0 bg-[#071321] p-6 text-white shadow-xl sm:p-8 lg:sticky lg:top-6">

          <p className="text-xs tracking-[0.3em] text-[#d8b879]">
            YOUR RESERVATION
          </p>

          <h2 className="mt-5 break-words text-2xl font-serif">
            {tour.name}
          </h2>

          <p className="mt-2 text-sm text-white/50">
            {tour.duration}
          </p>

          <div className="mt-8 space-y-5 border-y border-white/15 py-7">

            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-white/60">
                Passengers
              </span>
              <span>{passengers}</span>
            </div>

            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-white/60">
                Price per person
              </span>
              <span>${tour.price.toLocaleString("en-US")}</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span>Total price</span>
              <span className="font-semibold">
                ${total.toLocaleString("en-US")}
              </span>
            </div>

          </div>

          {/* DEPOSIT */}
          <div className="mt-7">

            <p className="text-sm text-white/60">
              50% Required Deposit
            </p>

            <p className="mt-2 text-4xl font-bold text-[#d8b879]">
              ${deposit.toLocaleString("en-US")}
            </p>

            <div className="mt-5 flex items-center justify-between gap-3 text-sm">

              <span className="text-white/50">
                Remaining balance
              </span>

              <span>
                ${balance.toLocaleString("en-US")}
              </span>

            </div>

          </div>

          {/* ERROR MESSAGE */}
          {errorMessage && (
            <div
              role="alert"
              className="mt-6 border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200"
            >
              {errorMessage}
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="mt-9 w-full bg-[#d8b879] px-4 py-4 text-xs font-bold tracking-widest text-[#071321] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
          >
            {loading
              ? "SUBMITTING BOOKING..."
              : "CONTINUE TO PAYMENT"}
          </button>

          <p className="mt-5 text-center text-xs leading-6 text-white/40">
            Flight availability, passenger weights and aircraft
            operating limits must be verified before confirmation.
          </p>

        </aside>

      </form>

      {/* FOOTER */}
      <footer className="bg-[#050d17] px-4 py-9 text-center text-xs text-white/40">
        © 2024 AiR Tour. All rights reserved.
      </footer>

    </main>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="p-10 text-center">
          Loading booking form...
        </div>
      }
    >
      <BookingForm />
    </Suspense>
  );
}
