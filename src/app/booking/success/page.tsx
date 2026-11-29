import { Suspense } from "react";
import PayPalCheckout from "./paypalcheckout";

type SuccessPageProps = {
  searchParams: Promise<{ id?: string | string[] }>;
};

async function BookingSuccessContent({
  searchParams,
}: SuccessPageProps) {
  const params = await searchParams;

  const bookingId =
    typeof params.id === "string" ? params.id : "";

  return (
    <main className="min-h-screen bg-[#071426] px-6 py-20 text-white">
      <div className="mx-auto max-w-2xl rounded-2xl border border-[#c9a45c]/40 bg-[#10233b] p-8 text-center shadow-2xl sm:p-12">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#c9a45c] text-4xl text-[#c9a45c]">
          ✓
        </div>

        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#c9a45c]">
          AiR Tour
        </p>

        <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
          Booking Request Received
        </h1>

        <p className="mb-8 leading-7 text-gray-300">
          Thank you for choosing AiR Tour. Your booking details
          have been received. Complete your deposit payment below.
        </p>

        <div className="mb-8 rounded-xl border border-white/10 bg-[#071426] p-5">
          <p className="mb-2 text-sm text-gray-400">
            Your Booking Reference
          </p>

          <p className="break-all font-mono text-sm text-[#c9a45c]">
            {bookingId || "Reference not available"}
          </p>
        </div>

        {bookingId ? (
          <PayPalCheckout bookingId={bookingId} />
        ) : (
          <p className="mb-8 text-yellow-300">
            Booking reference missing. Please contact AiR Tour.
          </p>
        )}

        <p className="mb-8 text-sm leading-6 text-gray-400">
          Your flight is not confirmed until your deposit has
          been verified and AiR Tour has confirmed your reservation.
        </p>

        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="/"
            className="rounded-lg bg-[#c9a45c] px-7 py-3 font-semibold text-[#071426] transition hover:bg-[#dfbd78]"
          >
            Return Home
          </a>

          <a
            href="/tours"
            className="rounded-lg border border-[#c9a45c] px-7 py-3 font-semibold text-[#c9a45c] transition hover:bg-[#c9a45c]/10"
          >
            View Tours
          </a>
        </div>

      </div>
    </main>
  );
}

export default function BookingSuccessPage({
  searchParams,
}: SuccessPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#071426] flex items-center justify-center text-white">
          Loading your booking...
        </main>
      }
    >
      <BookingSuccessContent searchParams={searchParams} />
    </Suspense>
  );
}
