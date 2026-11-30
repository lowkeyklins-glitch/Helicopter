"use client";

import Link from "next/link";

const tours = [
  {
    id: "Miami-discovery",
    name: "Miami Discovery",
    subtitle: "A breathtaking introduction",
    duration: "45 MINUTES",
    price: 800,
    tag: "MOST POPULAR",
    image: "/images/4-slide-6.jpg",
    description:
      "Take in spectacular views of the Miami on an unforgettable scenic flight above the beaches surrounding Miami.",
    highlights: [
      "Explore the vibrant beauty of Miami",
      "Scenic aerial photography opportunities",
      "An unforgettable introduction to Miami",
    ],
  },
  {
    id: "Adventure-experience",
    name: "Adventure experience",
    subtitle: "Spectacular ocean views",
    duration: "1 HOUR 30 MINUTES",
    price: 1600,
    tag: "SIGNATURE EXPERIENCE",
    image: "/images/4-slide-2.jpg",
    description:
      "Sour above Miami's beautiful coastline,taking in turquoise waters,golden beaches and spectacular ocean views.",
    highlights: [
      "Colourful lifeguard towers",
      "Extended aerial exploration",
      "Remarkable Miami,s views",
    ],
  },
  {
    id: "ultimate-experience",
    name: "The Ultimate experience",
    subtitle: "The extraordinary journey",
    duration: "2 HOURS",
    price: 2134,
    tag: "EXCLUSIVE JOURNEY",
    image: "/images/3-slide-5.jpg",
    description:
      "Enjoy an extended aerial adventure designed to showcase the magnificent scale and beauty of the Florida's world.",
    highlights: [
      "Explore Florida's islands",
      "Remarkable natural landscapes of the Everglades from above",
      "Our longest sample experience",
    ],
  },
];

export default function ToursPage() {
  return (
    <main className="min-h-screen bg-[#071321] text-white">
      <header className="border-b border-white/10 bg-[#071321]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <Link href="/" className="text-2xl font-semibold tracking-[0.2em]">
            AiR <span className="text-[#d8b879]">TOUR</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <Link href="/" className="transition hover:text-[#d8b879]">
              Home
            </Link>
            <Link
              href="/tours"
              className="text-[#d8b879]"
            >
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
            href="/#experiences"
            className="border border-[#d8b879] px-5 py-3 text-xs tracking-widest text-[#d8b879] transition hover:bg-[#d8b879] hover:text-[#071321]"
          >
            HOME
          </Link>
        </div>
      </header>
      <section className="bg-[#f7f6f2] px-6 py-24 text-[#102033]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[0.35em] text-[#a8874d]">
                FIND YOUR JOURNEY
              </p>
              <h2 className="mt-5 text-4xl font-light sm:text-5xl">
                Our flight experiences
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-gray-600">
              Every journey offers a different perspective on the remarkable
              beauty of Florida. Choose the experience that inspires you.
            </p>
          </div>

          <div className="space-y-10">
            {tours.map((tour, index) => (
              <article
                key={tour.id}
                className="grid overflow-hidden bg-white shadow-sm md:grid-cols-2"
              >
                <div
                  className={`relative min-h-[330px] overflow-hidden ${
                    index % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <img
                    src={tour.image}
                    alt={tour.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                  <span className="absolute left-6 top-6 bg-[#d8b879] px-4 py-3 text-[10px] tracking-widest text-[#071321]">
                    {tour.tag}
                  </span>
                </div>

                <div className="flex flex-col justify-center p-8 md:p-12">
                  <p className="text-xs tracking-[0.25em] text-[#a8874d]">
                    {tour.duration}
                  </p>

                  <h3 className="mt-4 text-3xl font-light sm:text-4xl">
                    {tour.name}
                  </h3>

                  <p className="mt-2 font-serif italic text-[#a8874d]">
                    {tour.subtitle}
                  </p>

                  <p className="mt-6 text-sm leading-7 text-gray-600">
                    {tour.description}
                  </p>

                  <div className="mt-7 border-t border-gray-200 pt-6">
                    <p className="text-xs tracking-widest text-gray-500">
                      EXPERIENCE HIGHLIGHTS
                    </p>

                    <ul className="mt-4 space-y-3">
                      {tour.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm text-gray-700"
                        >
                          <span className="text-[#a8874d]">✦</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-gray-200 pt-6">
                    <div>
                      <p className="text-xs text-gray-500">
                        Sample price per person
                      </p>
                      <p className="mt-1 text-3xl font-light">
                        ${tour.price}
                        <span className="text-xs text-gray-500">
                          {" "}USD
                        </span>
                      </p>
                    </div>

                    <Link
                      href={`/booking?tour=${tour.id}`}
                      className="bg-[#102033] px-7 py-4 text-xs tracking-widest text-white transition hover:bg-[#a8874d]"
                    >
                      BOOK THIS TOUR
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-12 text-center text-xs leading-6 text-gray-500">
            These tour names, descriptions, durations and prices are initial
            design examples. They must be confirmed by the operating company
            before bookings or payments are enabled.
          </p>
        </div>
      </section>

      <section className="bg-[#0b1b2c] px-6 py-24 text-center">
        <p className="text-xs tracking-[0.35em] text-[#d8b879]">
          YOUR FLORIDAN ADVENTURE AWAITS
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-light sm:text-5xl">
          The view is even better from above.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/60">
          Discover a new perspective on one of the world's most remarkable
          wilderness destinations.
        </p>

        <Link
          href="/"
          className="mt-9 inline-block border border-[#d8b879] px-8 py-4 text-xs tracking-widest text-[#d8b879] transition hover:bg-[#d8b879] hover:text-[#071321]"
        >
          BACK TO HOME
        </Link>
      </section>

      <footer className="bg-[#050d17] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row">
          <div>
            <p className="text-xl tracking-[0.2em]">
              AiR <span className="text-[#d8b879]">TOUR</span>
            </p>
            <p className="mt-2 text-sm text-white/45">
              Extraordinary journeys above Florida.
            </p>
          </div>

          <p className="text-xs text-white/40">
            © 2024 AiR Tour. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
