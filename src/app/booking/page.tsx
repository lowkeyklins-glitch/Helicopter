"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const tours = [
  {
    id: "miami-discovery",
    name: "Miami Discovery",
    duration: "45 Minutes",
    price: 800,
  },
  {
    id: "adventure-experience",
    name: "Adventure Experience",
    duration: "1 hour 30 Minutes",
    price: 1600,
  },
  {
    id: "ultimate-exeperience",
    name: " The Ultimate Experince",
    duration: "2 hours",
    price: 2134,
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
    <main className="min-h-screen bg-[#f7f6f2] text-[#102033]">

      <header className="bg-[#071321] px-6 py-6 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a
            href="/"
            className="text-2xl font-semibold tracking-[0.2em]"
          >
            AiR <span className="text-[#d8b879]">TOUR</span>
          </a>

          <a href="/tours" className="text-sm text-[#d8b879]">
            Explore Tours
          </a>
        </div>
      </header>

      <section className="bg-[#0b1b2c] px-6 py-20 text-center text-white">
        <p className="text-xs tracking-[0.4em] text-[#d8b879]">
          YOUR FLOEIDAN ADVENTURE
        </p>

        <h1 className="mt-5 text-4xl font-light md:text-6xl">
          Reserve Your Experience
        </h1>

        <p className="mt-5 text-white/60">
          Complete your booking details below.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-3"
      >

        <div className="space-y-8 lg:col-span-2">

          <section className="bg-white p-7 shadow-sm md:p-10">
            <p className="text-xs tracking-[0.3em] text-[#a8874d]">
              STEP 01
            </p>

            <h2 className="mt-3 text-2xl font-serif">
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
              className="mt-3 w-full border border-gray-300 bg-white p-4 outline-none focus:border-[#a8874d]"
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

            <div className="mt-8 grid gap-6 md:grid-cols-2">

              <div>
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
                  className="mt-3 w-full border border-gray-300 p-4"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold">
                  Number of Passengers
                </label>

                <select
                  value={passengers}
                  onChange={(event) =>
                    setPassengers(Number(event.target.value))
                  }
                  className="mt-3 w-full border border-gray-300 bg-white p-4"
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

          <section className="bg-white p-7 shadow-sm md:p-10">
            <p className="text-xs tracking-[0.3em] text-[#a8874d]">
              STEP 02
            </p>

            <h2 className="mt-3 text-2xl font-serif">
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
                  className="mt-3 w-full border border-gray-300 p-4"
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
                  className="mt-3 w-full border border-gray-300 p-4"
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
                  className="mt-3 w-full border border-gray-300 p-4"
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
                  className="mt-3 w-full border border-gray-300 p-4"
                />
              </div>

            </div>
          </section>

        </div>

        <aside className="h-fit bg-[#071321] p-8 text-white shadow-xl">

          <p className="text-xs tracking-[0.3em] text-[#d8b879]">
            YOUR RESERVATION
          </p>

          <h2 className="mt-5 text-2xl font-serif">
            {tour.name}
          </h2>

          <p className="mt-2 text-sm text-white/50">
            {tour.duration}
          </p>

          <div className="mt-8 space-y-5 border-y border-white/15 py-7">

            <div className="flex justify-between text-sm">
              <span className="text-white/60">Passengers</span>
              <span>{passengers}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-white/60">Price per person</span>
              <span>${tour.price}</span>
            </div>

            <div className="flex justify-between">
              <span>Total price</span>
              <span className="font-semibold">
                ${total.toLocaleString("en-US")}
              </span>
            </div>

          </div>

          <div className="mt-7">

            <p className="text-sm text-white/60">
              50% Required Deposit
            </p>

            <p className="mt-2 text-4xl font-bold text-[#d8b879]">
              ${deposit.toLocaleString("en-US")}
            </p>

            <div className="mt-5 flex justify-between text-sm">
              <span className="text-white/50">
                Remaining balance
              </span>

              <span>
                ${balance.toLocaleString("en-US")}
              </span>
            </div>

          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mt-6 border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-9 w-full bg-[#d8b879] px-5 py-4 text-sm font-bold tracking-widest text-[#071321] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "SUBMITTING BOOKING..." : "CONTINUE TO PAYMENT"}
          </button>

          <p className="mt-5 text-center text-xs leading-6 text-white/40">
            Flight availability, passenger weights and aircraft
            operating limits must be verified before confirmation.
          </p>

        </aside>

      </form>

      <footer className="bg-[#050d17] px-6 py-9 text-center text-xs text-white/40">
        © 2024 AiR Tour. All rights reserved.
      </footer>

    </main>
  );
}
export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading booking form...</div>}>
      <BookingForm />
    </Suspense>
  );
}
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const tours = [
  {
    id: "miami-discovery",
    name: "Miami Discovery",
    duration: "45 Minutes",
    price: 800,
  },
  {
    id: "adventure-experience",
    name: "Adventure Experience",
    duration: "1 hour 30 Minutes",
    price: 1600,
  },
  {
    id: "ultimate-exeperience",
    name: " The Ultimate Experince",
    duration: "2 hours",
    price: 2134,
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
    <main className="min-h-screen bg-[#f7f6f2] text-[#102033]">

      <header className="bg-[#071321] px-6 py-6 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a
            href="/"
            className="text-2xl font-semibold tracking-[0.2em]"
          >
            AiR <span className="text-[#d8b879]">TOUR</span>
          </a>

          <a href="/tours" className="text-sm text-[#d8b879]">
            Explore Tours
          </a>
        </div>
      </header>

      <section className="bg-[#0b1b2c] px-6 py-20 text-center text-white">
        <p className="text-xs tracking-[0.4em] text-[#d8b879]">
          YOUR FLOEIDAN ADVENTURE
        </p>

        <h1 className="mt-5 text-4xl font-light md:text-6xl">
          Reserve Your Experience
        </h1>

        <p className="mt-5 text-white/60">
          Complete your booking details below.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-3"
      >

        <div className="space-y-8 lg:col-span-2">

          <section className="bg-white p-7 shadow-sm md:p-10">
            <p className="text-xs tracking-[0.3em] text-[#a8874d]">
              STEP 01
            </p>

            <h2 className="mt-3 text-2xl font-serif">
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
              className="mt-3 w-full border border-gray-300 bg-white p-4 outline-none focus:border-[#a8874d]"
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

            <div className="mt-8 grid gap-6 md:grid-cols-2">

              <div>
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
                  className="mt-3 w-full border border-gray-300 p-4"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold">
                  Number of Passengers
                </label>

                <select
                  value={passengers}
                  onChange={(event) =>
                    setPassengers(Number(event.target.value))
                  }
                  className="mt-3 w-full border border-gray-300 bg-white p-4"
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

          <section className="bg-white p-7 shadow-sm md:p-10">
            <p className="text-xs tracking-[0.3em] text-[#a8874d]">
              STEP 02
            </p>

            <h2 className="mt-3 text-2xl font-serif">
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
                  className="mt-3 w-full border border-gray-300 p-4"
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
                  className="mt-3 w-full border border-gray-300 p-4"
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
                  className="mt-3 w-full border border-gray-300 p-4"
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
                  className="mt-3 w-full border border-gray-300 p-4"
                />
              </div>

            </div>
          </section>

        </div>

        <aside className="h-fit bg-[#071321] p-8 text-white shadow-xl">

          <p className="text-xs tracking-[0.3em] text-[#d8b879]">
            YOUR RESERVATION
          </p>

          <h2 className="mt-5 text-2xl font-serif">
            {tour.name}
          </h2>

          <p className="mt-2 text-sm text-white/50">
            {tour.duration}
          </p>

          <div className="mt-8 space-y-5 border-y border-white/15 py-7">

            <div className="flex justify-between text-sm">
              <span className="text-white/60">Passengers</span>
              <span>{passengers}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-white/60">Price per person</span>
              <span>${tour.price}</span>
            </div>

            <div className="flex justify-between">
              <span>Total price</span>
              <span className="font-semibold">
                ${total.toLocaleString("en-US")}
              </span>
            </div>

          </div>

          <div className="mt-7">

            <p className="text-sm text-white/60">
              50% Required Deposit
            </p>

            <p className="mt-2 text-4xl font-bold text-[#d8b879]">
              ${deposit.toLocaleString("en-US")}
            </p>

            <div className="mt-5 flex justify-between text-sm">
              <span className="text-white/50">
                Remaining balance
              </span>

              <span>
                ${balance.toLocaleString("en-US")}
              </span>
            </div>

          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mt-6 border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-9 w-full bg-[#d8b879] px-5 py-4 text-sm font-bold tracking-widest text-[#071321] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "SUBMITTING BOOKING..." : "CONTINUE TO PAYMENT"}
          </button>

          <p className="mt-5 text-center text-xs leading-6 text-white/40">
            Flight availability, passenger weights and aircraft
            operating limits must be verified before confirmation.
          </p>

        </aside>

      </form>

      <footer className="bg-[#050d17] px-6 py-9 text-center text-xs text-white/40">
        © 2024 AiR Tour. All rights reserved.
      </footer>

    </main>
  );
}
export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading booking form...</div>}>
      <BookingForm />
    </Suspense>
  );
}
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const tours = [
  {
    id: "miami-discovery",
    name: "Miami Discovery",
    duration: "45 Minutes",
    price: 800,
  },
  {
    id: "adventure-experience",
    name: "Adventure Experience",
    duration: "1 hour 30 Minutes",
    price: 1600,
  },
  {
    id: "ultimate-exeperience",
    name: " The Ultimate Experince",
    duration: "2 hours",
    price: 2134,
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
    <main className="min-h-screen bg-[#f7f6f2] text-[#102033]">

      <header className="bg-[#071321] px-6 py-6 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a
            href="/"
            className="text-2xl font-semibold tracking-[0.2em]"
          >
            AiR <span className="text-[#d8b879]">TOUR</span>
          </a>

          <a href="/tours" className="text-sm text-[#d8b879]">
            Explore Tours
          </a>
        </div>
      </header>

      <section className="bg-[#0b1b2c] px-6 py-20 text-center text-white">
        <p className="text-xs tracking-[0.4em] text-[#d8b879]">
          YOUR FLOEIDAN ADVENTURE
        </p>

        <h1 className="mt-5 text-4xl font-light md:text-6xl">
          Reserve Your Experience
        </h1>

        <p className="mt-5 text-white/60">
          Complete your booking details below.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-3"
      >

        <div className="space-y-8 lg:col-span-2">

          <section className="bg-white p-7 shadow-sm md:p-10">
            <p className="text-xs tracking-[0.3em] text-[#a8874d]">
              STEP 01
            </p>

            <h2 className="mt-3 text-2xl font-serif">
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
              className="mt-3 w-full border border-gray-300 bg-white p-4 outline-none focus:border-[#a8874d]"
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

            <div className="mt-8 grid gap-6 md:grid-cols-2">

              <div>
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
                  className="mt-3 w-full border border-gray-300 p-4"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold">
                  Number of Passengers
                </label>

                <select
                  value={passengers}
                  onChange={(event) =>
                    setPassengers(Number(event.target.value))
                  }
                  className="mt-3 w-full border border-gray-300 bg-white p-4"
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

          <section className="bg-white p-7 shadow-sm md:p-10">
            <p className="text-xs tracking-[0.3em] text-[#a8874d]">
              STEP 02
            </p>

            <h2 className="mt-3 text-2xl font-serif">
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
                  className="mt-3 w-full border border-gray-300 p-4"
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
                  className="mt-3 w-full border border-gray-300 p-4"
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
                  className="mt-3 w-full border border-gray-300 p-4"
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
                  className="mt-3 w-full border border-gray-300 p-4"
                />
              </div>

            </div>
          </section>

        </div>

        <aside className="h-fit bg-[#071321] p-8 text-white shadow-xl">

          <p className="text-xs tracking-[0.3em] text-[#d8b879]">
            YOUR RESERVATION
          </p>

          <h2 className="mt-5 text-2xl font-serif">
            {tour.name}
          </h2>

          <p className="mt-2 text-sm text-white/50">
            {tour.duration}
          </p>

          <div className="mt-8 space-y-5 border-y border-white/15 py-7">

            <div className="flex justify-between text-sm">
              <span className="text-white/60">Passengers</span>
              <span>{passengers}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-white/60">Price per person</span>
              <span>${tour.price}</span>
            </div>

            <div className="flex justify-between">
              <span>Total price</span>
              <span className="font-semibold">
                ${total.toLocaleString("en-US")}
              </span>
            </div>

          </div>

          <div className="mt-7">

            <p className="text-sm text-white/60">
              50% Required Deposit
            </p>

            <p className="mt-2 text-4xl font-bold text-[#d8b879]">
              ${deposit.toLocaleString("en-US")}
            </p>

            <div className="mt-5 flex justify-between text-sm">
              <span className="text-white/50">
                Remaining balance
              </span>

              <span>
                ${balance.toLocaleString("en-US")}
              </span>
            </div>

          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mt-6 border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-9 w-full bg-[#d8b879] px-5 py-4 text-sm font-bold tracking-widest text-[#071321] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "SUBMITTING BOOKING..." : "CONTINUE TO PAYMENT"}
          </button>

          <p className="mt-5 text-center text-xs leading-6 text-white/40">
            Flight availability, passenger weights and aircraft
            operating limits must be verified before confirmation.
          </p>

        </aside>

      </form>

      <footer className="bg-[#050d17] px-6 py-9 text-center text-xs text-white/40">
        © 2024 AiR Tour. All rights reserved.
      </footer>

    </main>
  );
}
export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading booking form...</div>}>
      <BookingForm />
    </Suspense>
  );
}
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const tours = [
  {
    id: "miami-discovery",
    name: "Miami Discovery",
    duration: "45 Minutes",
    price: 800,
  },
  {
    id: "adventure-experience",
    name: "Adventure Experience",
    duration: "1 hour 30 Minutes",
    price: 1600,
  },
  {
    id: "ultimate-exeperience",
    name: " The Ultimate Experince",
    duration: "2 hours",
    price: 2134,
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
    <main className="min-h-screen bg-[#f7f6f2] text-[#102033]">

      <header className="bg-[#071321] px-6 py-6 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a
            href="/"
            className="text-2xl font-semibold tracking-[0.2em]"
          >
            AiR <span className="text-[#d8b879]">TOUR</span>
          </a>

          <a href="/tours" className="text-sm text-[#d8b879]">
            Explore Tours
          </a>
        </div>
      </header>

      <section className="bg-[#0b1b2c] px-6 py-20 text-center text-white">
        <p className="text-xs tracking-[0.4em] text-[#d8b879]">
          YOUR FLOEIDAN ADVENTURE
        </p>

        <h1 className="mt-5 text-4xl font-light md:text-6xl">
          Reserve Your Experience
        </h1>

        <p className="mt-5 text-white/60">
          Complete your booking details below.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-3"
      >

        <div className="space-y-8 lg:col-span-2">

          <section className="bg-white p-7 shadow-sm md:p-10">
            <p className="text-xs tracking-[0.3em] text-[#a8874d]">
              STEP 01
            </p>

            <h2 className="mt-3 text-2xl font-serif">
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
              className="mt-3 w-full border border-gray-300 bg-white p-4 outline-none focus:border-[#a8874d]"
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

            <div className="mt-8 grid gap-6 md:grid-cols-2">

              <div>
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
                  className="mt-3 w-full border border-gray-300 p-4"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold">
                  Number of Passengers
                </label>

                <select
                  value={passengers}
                  onChange={(event) =>
                    setPassengers(Number(event.target.value))
                  }
                  className="mt-3 w-full border border-gray-300 bg-white p-4"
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

          <section className="bg-white p-7 shadow-sm md:p-10">
            <p className="text-xs tracking-[0.3em] text-[#a8874d]">
              STEP 02
            </p>

            <h2 className="mt-3 text-2xl font-serif">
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
                  className="mt-3 w-full border border-gray-300 p-4"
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
                  className="mt-3 w-full border border-gray-300 p-4"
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
                  className="mt-3 w-full border border-gray-300 p-4"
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
                  className="mt-3 w-full border border-gray-300 p-4"
                />
              </div>

            </div>
          </section>

        </div>

        <aside className="h-fit bg-[#071321] p-8 text-white shadow-xl">

          <p className="text-xs tracking-[0.3em] text-[#d8b879]">
            YOUR RESERVATION
          </p>

          <h2 className="mt-5 text-2xl font-serif">
            {tour.name}
          </h2>

          <p className="mt-2 text-sm text-white/50">
            {tour.duration}
          </p>

          <div className="mt-8 space-y-5 border-y border-white/15 py-7">

            <div className="flex justify-between text-sm">
              <span className="text-white/60">Passengers</span>
              <span>{passengers}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-white/60">Price per person</span>
              <span>${tour.price}</span>
            </div>

            <div className="flex justify-between">
              <span>Total price</span>
              <span className="font-semibold">
                ${total.toLocaleString("en-US")}
              </span>
            </div>

          </div>

          <div className="mt-7">

            <p className="text-sm text-white/60">
              50% Required Deposit
            </p>

            <p className="mt-2 text-4xl font-bold text-[#d8b879]">
              ${deposit.toLocaleString("en-US")}
            </p>

            <div className="mt-5 flex justify-between text-sm">
              <span className="text-white/50">
                Remaining balance
              </span>

              <span>
                ${balance.toLocaleString("en-US")}
              </span>
            </div>

          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mt-6 border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-9 w-full bg-[#d8b879] px-5 py-4 text-sm font-bold tracking-widest text-[#071321] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "SUBMITTING BOOKING..." : "CONTINUE TO PAYMENT"}
          </button>

          <p className="mt-5 text-center text-xs leading-6 text-white/40">
            Flight availability, passenger weights and aircraft
            operating limits must be verified before confirmation.
          </p>

        </aside>

      </form>

      <footer className="bg-[#050d17] px-6 py-9 text-center text-xs text-white/40">
        © 2024 AiR Tour. All rights reserved.
      </footer>

    </main>
  );
}
export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading booking form...</div>}>
      <BookingForm />
    </Suspense>
  );
}
