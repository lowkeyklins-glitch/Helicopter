"use client";

import Link from "next/link";

const tours = [
  {
    id: "miami-discovery",
    name: "Miami Discovery",
    subtitle: "A breathtaking introduction",
    duration: "45 MINUTES",
    price: 800,
    tag: "MOST POPULAR",
    image: "/images/4-slide-6.jpg",
    description:
      "Take in spectacular views of Miami on an unforgettable scenic flight above the beautiful beaches surrounding the city.",
    highlights: [
      "Explore the vibrant beauty of Miami",
      "Scenic aerial photography opportunities",
      "An unforgettable introduction to Miami",
    ],
  },
  {
    id: "adventure-experience",
    name: "Adventure Experience",
    subtitle: "Spectacular ocean views",
    duration: "1 HOUR 30 MINUTES",
    price: 1600,
    tag: "SIGNATURE EXPERIENCE",
    image: "/images/4-slide-2.jpg",
    description:
      "Soar above Miami's beautiful coastline, taking in turquoise waters, golden beaches and spectacular ocean views.",
    highlights: [
      "Colourful lifeguard towers",
      "Extended aerial exploration",
      "Remarkable Miami views",
    ],
  },
  {
    id: "ultimate-exeperience",
    name: "The Ultimate Experience",
    subtitle: "The extraordinary journey",
    duration: "2 HOURS",
    price: 2134,
    tag: "EXCLUSIVE JOURNEY",
    image: "/images/3-slide-5.jpg",
    description:
      "Enjoy an extended aerial adventure designed to showcase the magnificent scale and beauty of Florida.",
    highlights: [
      "Explore Florida's islands",
      "Remarkable Everglades landscapes from above",
      "Our longest sample experience",
    ],
  },
];

export default function ToursPage() {
  return (
    <main className="min-h-screen bg-[#071321] text-white">

      {/* HEADER */}
      <header className="border-b border-white/10 bg-[#071321]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-5 sm:px-6 sm:py-6">

          <Link
            href="/"
            className="text-xl font-semibold tracking-[0.12em] sm:text-2xl sm:tracking-[0.2em]"
          >
            AiR <span className="text-[#d8b879]">TOUR</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <Link href="/" className="transition hover:text-[#d8b879]">
              Home
            </Link>

            <Link href="/tours" className="text-[#d8b879]">
              Experiences
            </Link>

            <Link href="/#about" className="transition hover:text-[#d8b879]">
              About
            </Link>

            <Link href="/#contact" className="transition hover:text-[#d8b879]">
              Contact
            </Link>
          </nav>

          <Link
            href="/"
            className="border border-[#d8b879] px-3 py-2 text-[10px] tracking-widest text-[#d8b879] transition hover:bg-[#d8b879] hover:text-[#071321] sm:px-5 sm:py-3 sm:text-xs"
          >
            HOME
          </Link>

        </div>
      </header>

      {/* INTRODUCTION */}
      <section className="bg-[#f7f6f2] px-4 py-12 text-[#102033] sm:px-6 sm:py-20 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-16 md:flex-row md:items-end">

            <div>
              <p className="text-[10px] tracking-[0.3em] text-[#a8874d] sm:text-xs sm:tracking-[0.35em]">
                FIND YOUR JOURNEY
              </p>

              <h1 className="mt-4 text-3xl font-light sm:text-5xl">
                Our Flight Experiences
              </h1>
            </div>

            <p className="max-w-md text-xs leading-6 text-gray-600 sm:text-sm sm:leading-7">
              Every journey offers a different perspective on the remarkable
              beauty of Florida. Choose the experience that inspires you.
            </p>

          </div>

          {/* THREE-CARD GRID */}
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 lg:gap-8">

            {tours.map((tour) => (

              <article
                key={tour.id}
                className="flex min-w-0 flex-col overflow-hidden bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* IMAGE */}
                <div className="relative h-36 w-full shrink-0 overflow-hidden sm:h-56 lg:h-64">

                  <img
                    src={tour.image}
                    alt={tour.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />

                  <span className="absolute left-2 top-2 max-w-[90%] bg-[#d8b879] px-2 py-2 text-[7px] font-semibold tracking-wider text-[#071321] sm:left-4 sm:top-4 sm:px-4 sm:text-[10px]">
                    {tour.tag}
                  </span>

                </div>

                {/* CARD CONTENT */}
                <div className="flex flex-1 flex-col p-3 sm:p-6">

                  <p className="text-[8px] tracking-wider text-[#a8874d] sm:text-xs sm:tracking-[0.2em]">
                    {tour.duration}
                  </p>

                  <h2 className="mt-2 text-base font-light leading-tight sm:mt-4 sm:text-2xl lg:text-3xl">
                    {tour.name}
                  </h2>

                  <p className="mt-2 text-[10px] font-serif italic text-[#a8874d] sm:text-sm">
                    {tour.subtitle}
                  </p>

                  <p className="mt-3 text-[10px] leading-5 text-gray-600 sm:mt-5 sm:text-sm sm:leading-7">
                    {tour.description}
                  </p>

                  {/* HIGHLIGHTS */}
                  <div className="mt-4 border-t border-gray-200 pt-3 sm:mt-6 sm:pt-5">

                    <p className="text-[8px] tracking-wider text-gray-500 sm:text-[10px] sm:tracking-widest">
                      EXPERIENCE HIGHLIGHTS
                    </p>

                    <ul className="mt-3 space-y-2">

                      {tour.highlights.map((highlight) => (

                        <li
                          key={highlight}
                          className="flex items-start gap-1.5 text-[9px] leading-4 text-gray-700 sm:gap-2 sm:text-xs sm:leading-6"
                        >
                          <span className="text-[#a8874d]">✦</span>
                          <span>{highlight}</span>
                        </li>

                      ))}

                    </ul>

                  </div>

                  {/* PRICE AND BOOKING */}
                  <div className="mt-auto border-t border-gray-200 pt-4 sm:mt-7 sm:pt-6">

                    <p className="text-[9px] text-gray-500 sm:text-xs">
                      Price per person
                    </p>

                    <p className="mt-1 text-xl font-light sm:text-3xl">
                      ${tour.price.toLocaleString("en-US")}

                      <span className="ml-1 text-[9px] text-gray-500 sm:text-xs">
                        USD
                      </span>
                    </p>

                    <Link
                      href={`/booking?tour=${tour.id}`}
                      className="mt-4 flex min-h-10 w-full items-center justify-center bg-[#102033] px-2 py-3 text-center text-[8px] font-semibold tracking-wider text-white transition hover:bg-[#a8874d] sm:mt-6 sm:min-h-12 sm:px-4 sm:text-xs sm:tracking-widest"
                    >
                      BOOK THIS TOUR
                    </Link>

                  </div>

                </div>

              </article>

            ))}

          </div>

          <p className="mt-10 text-center text-[10px] leading-5 text-gray-500 sm:mt-12 sm:text-xs sm:leading-6">
            These tour names, descriptions, durations and prices are initial
            design examples. They must be confirmed by the operating company
            before bookings or payments are enabled.
          </p>

        </div>

      </section>

      {/* CALL TO ACTION */}
      <section className="bg-[#0b1b2c] px-4 py-16 text-center sm:px-6 sm:py-24">

        <p className="text-[10px] tracking-[0.3em] text-[#d8b879] sm:text-xs sm:tracking-[0.35em]">
          YOUR FLORIDAN ADVENTURE AWAITS
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-light sm:mt-6 sm:text-5xl">
          The view is even better from above.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-xs leading-6 text-white/60 sm:mt-6 sm:text-sm sm:leading-7">
          Discover a new perspective on one of the world's most remarkable
          wilderness destinations.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block border border-[#d8b879] px-6 py-4 text-[10px] tracking-widest text-[#d8b879] transition hover:bg-[#d8b879] hover:text-[#071321] sm:mt-9 sm:px-8 sm:text-xs"
        >
          BACK TO HOME
        </Link>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#050d17] px-4 py-8 sm:px-6 sm:py-10">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>

            <p className="text-lg tracking-[0.2em] sm:text-xl">
              AiR <span className="text-[#d8b879]">TOUR</span>
            </p>

            <p className="mt-2 text-xs text-white/45 sm:text-sm">
              Extraordinary journeys above Florida.
            </p>

          </div>

          <p className="text-[10px] text-white/40 sm:text-xs">
            © 2024 AiR Tour. All rights reserved.
          </p>

        </div>

      </footer>

    </main>
  );
}
