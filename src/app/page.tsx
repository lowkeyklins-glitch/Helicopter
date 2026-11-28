"use client";

import { useState } from "react";
import Link from "next/link";


export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#071321] text-white">
      <header className="absolute z-20 w-full border-b border-white/15">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <Link href="/" className="text-2xl font-semibold tracking-[0.2em]">
            AiR <span className="text-[#d8b879]">TOUR</span>
          </Link>

          <nav className="hidden items-center gap-9 text-sm md:flex">
            <Link href="/" className="hover:text-[#d8b879]">Home</Link>
            <Link href="/tours" className="hover:text-[#d8b879]">Experiences</Link>
            <Link href="/#about" className="hover:text-[#d8b879]">About</Link>
            <Link href="/#contact" className="hover:text-[#d8b879]">Contact</Link>
          </nav>

          <Link
            href="/tours"
            className="hidden border border-[#d8b879] px-6 py-3 text-xs tracking-widest text-[#d8b879] transition hover:bg-[#d8b879] hover:text-[#071321] md:block"
          >
            BOOK YOUR FLIGHT
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl md:hidden"
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-5 bg-[#071321] px-6 pb-6 md:hidden">
            <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/tours" onClick={() => setMenuOpen(false)}>Experiences</Link>
            <Link href="/#about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link href="/#contact" onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link href="/tours" onClick={() => setMenuOpen(false)} className="text-[#d8b879]">
              BOOK YOUR FLIGHT
            </Link>
          </div>
        )}
      </header>

      <section
        id="home"
        className="relative flex min-h-[760px] items-center bg-cover bg-center px-6 pt-32"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(4,13,24,.88), rgba(4,13,24,.35)), url('/images/s7-3.jpg')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl py-24">
          <p className="mb-7 text-xs tracking-[0.4em] text-[#d8b879]">
            ALASKA · DENALI NATIONAL PARK
          </p>

          <h1 className="max-w-4xl text-5xl font-light leading-tight sm:text-6xl md:text-8xl">
            Experience
            <br />
            the extraordinary
            <br />
            <span className="font-serif italic text-[#d8b879]">
              from above.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-white/75">
            Discover the breathtaking beauty of Denali through exclusive
            helicopter journeys designed for unforgettable moments.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/tours"
              className="bg-[#d8b879] px-8 py-4 text-xs font-semibold tracking-widest text-[#071321] transition hover:bg-white"
            >
              EXPLORE EXPERIENCES
            </Link>
          </div>

          <div className="mt-20 flex flex-wrap gap-12 border-t border-white/20 pt-8">
            <div>
              <p className="text-2xl text-[#d8b879]">01</p>
              <p className="mt-2 text-xs tracking-widest text-white/65">EXTRAORDINARY VIEWS</p>
            </div>
            <div>
              <p className="text-2xl text-[#d8b879]">02</p>
              <p className="mt-2 text-xs tracking-widest text-white/65">PREMIUM EXPERIENCES</p>
            </div>
            <div>
              <p className="text-2xl text-[#d8b879]">03</p>
              <p className="mt-2 text-xs tracking-widest text-white/65">UNFORGETTABLE JOURNEYS</p>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[#050d17] px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <p className="text-2xl tracking-[0.2em]">
              AiR <span className="text-[#d8b879]">TOUR</span>
            </p>
            <p className="mt-3 text-sm text-white/50">
              Extraordinary journeys above Alaska.
            </p>
          </div>

          <div className="text-sm text-white/60">
            <p className="mb-3 text-xs tracking-widest text-[#d8b879]">
              GET IN TOUCH
            </p>
            <p>Denali, Alaska, USA</p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-xs text-white/40">
          © 2024 AiR Tour. All rights reserved.
        </div>
      </footer>
    </main>
  );
}