"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaBookOpen,
  FaHistory,
  FaPlayCircle,
  FaLandmark,
  FaLanguage,
  FaScroll,
} from "react-icons/fa";
import { GiCandleLight, GiLotusFlower } from "react-icons/gi";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#170a06] text-[#f5e6d3]">
      {/* Fonts */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Yatra+One&family=Poppins:wght@300;400;600;700&family=Noto+Sans+Devanagari:wght@400;600&display=swap"
      />

      {/* Ambient warm glow — inspired by the tricolor: saffron, navy chakra-blue, a touch of green */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[#ff9933]/20 blur-[150px]" />
        <div className="absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#0b3d91]/25 blur-[140px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#7a1f1f]/30 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#0f5132]/20 blur-[140px]" />
        <div className="absolute top-1/2 right-10 h-64 w-64 rounded-full bg-[#d4af37]/15 blur-[130px]" />
      </div>

      {/* Top temple-arch border pattern */}
      <svg
        className="absolute top-0 left-0 w-full opacity-40"
        height="28"
        viewBox="0 0 400 28"
        preserveAspectRatio="none"
      >
        <path
          d="M0,28 Q10,0 20,28 Q30,0 40,28 Q50,0 60,28 Q70,0 80,28 Q90,0 100,28 Q110,0 120,28 Q130,0 140,28 Q150,0 160,28 Q170,0 180,28 Q190,0 200,28 Q210,0 220,28 Q230,0 240,28 Q250,0 260,28 Q270,0 280,28 Q290,0 300,28 Q310,0 320,28 Q330,0 340,28 Q350,0 360,28 Q370,0 380,28 Q390,0 400,28"
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.5"
        />
      </svg>

      {/* Static corner mandala motifs — top-left & bottom-right */}
      <svg
        className="pointer-events-none absolute -left-10 -top-10 opacity-[0.12]"
        width="220"
        height="220"
        viewBox="0 0 100 100"
      >
        <circle cx="50" cy="50" r="46" fill="none" stroke="#d4af37" strokeWidth="0.6" />
        <circle cx="50" cy="50" r="34" fill="none" stroke="#d4af37" strokeWidth="0.6" />
        <circle cx="50" cy="50" r="22" fill="none" stroke="#ff9933" strokeWidth="0.6" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1="50"
            y1="4"
            x2="50"
            y2="16"
            stroke="#d4af37"
            strokeWidth="0.6"
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}
      </svg>

      <svg
        className="pointer-events-none absolute -right-10 -bottom-10 opacity-[0.12]"
        width="220"
        height="220"
        viewBox="0 0 100 100"
      >
        <circle cx="50" cy="50" r="46" fill="none" stroke="#d4af37" strokeWidth="0.6" />
        <circle cx="50" cy="50" r="34" fill="none" stroke="#d4af37" strokeWidth="0.6" />
        <circle cx="50" cy="50" r="22" fill="none" stroke="#ff9933" strokeWidth="0.6" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1="50"
            y1="4"
            x2="50"
            y2="16"
            stroke="#d4af37"
            strokeWidth="0.6"
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}
      </svg>

      {/* Brand header — static, always visible */}
      <header className="absolute top-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-[#d4af37]/20 bg-[#170a06]/40 px-6 py-2 backdrop-blur-md">
        <Image
          src="/hindlogo.png.jpeg"
          alt="Hindigenous logo"
          width={40}
          height={40}
          className="h-10 w-10 rounded-full object-contain"
          priority
        />
        <span
          style={{ fontFamily: "'Yatra One', cursive" }}
          className="text-2xl tracking-wide text-[#f5e6d3] md:text-3xl"
        >
          HIND<span className="text-[#ff9933]">I</span>GENOUS
        </span>
      </header>

      {/* Floating diyas instead of generic dots */}
      <motion.div
        animate={{ y: [-18, 18, -18] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute left-16 top-32 text-3xl text-[#ff9933] drop-shadow-[0_0_10px_rgba(255,153,51,0.8)]"
      >
        <GiCandleLight />
      </motion.div>

      <motion.div
        animate={{ y: [16, -16, 16] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute right-20 top-52 text-2xl text-[#d4af37] drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]"
      >
        <GiCandleLight />
      </motion.div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-32 left-1/4 text-2xl text-[#7a1f1f]"
      >
        <GiLotusFlower />
      </motion.div>

      <section className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-24 text-center">
        {/* Ashoka Chakra — signature centerpiece */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -z-10 opacity-[0.07]"
        >
          <svg width="640" height="640" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill="none" stroke="#0b3d91" strokeWidth="1.2" />
            <circle cx="50" cy="50" r="3" fill="#0b3d91" />
            {Array.from({ length: 24 }).map((_, i) => {
              const angle = (i * 360) / 24;
              return (
                <line
                  key={i}
                  x1="50"
                  y1="50"
                  x2="50"
                  y2="6"
                  stroke="#0b3d91"
                  strokeWidth="1"
                  transform={`rotate(${angle} 50 50)`}
                />
              );
            })}
          </svg>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
          className="mb-6 rounded-full border border-[#d4af37]/60 bg-[#d4af37]/5 px-7 py-3 text-base tracking-wide text-[#d4af37] shadow-[0_0_25px_-8px_rgba(212,175,55,0.6)] md:text-lg"
        >
          🪔 जल्द आ रहा है — भारत की गाथा
        </motion.h2>

        <motion.h1
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ fontFamily: "'Yatra One', cursive" }}
          className="bg-gradient-to-r from-[#ff9933] via-[#d4af37] to-[#7a1f1f] bg-clip-text text-7xl text-transparent md:text-9xl"
        >
          COMING SOON
        </motion.h1>

        <div className="mt-8 flex items-center gap-4 text-[#d4af37]">
          <span className="h-px w-24 bg-[#d4af37]/50" />
          <GiLotusFlower className="text-2xl" />
          <span className="h-px w-24 bg-[#d4af37]/50" />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
          className="mt-10 max-w-4xl text-xl leading-10 text-[#f5e6d3]/80 md:text-2xl"
        >
          जल्द ही यहाँ आपको भारत का गौरवशाली इतिहास, महान योद्धाओं की
          कहानियाँ, धार्मिक एवं सांस्कृतिक लेख, ऐतिहासिक वीडियो और ज्ञानवर्धक
          कंटेंट देखने को मिलेगा।
        </motion.p>

        {/* Rigveda quote — timeless Indian wisdom, sets the tone */}
        <div className="mt-10 max-w-2xl rounded-2xl border border-[#d4af37]/20 bg-gradient-to-b from-[#2a150c]/50 to-transparent px-8 py-6">
          <p
            style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
            className="text-xl text-[#ff9933] md:text-2xl"
          >
            आ नो भद्राः क्रतवो यन्तु विश्वतः
          </p>
          <p className="mt-2 text-sm italic text-[#f5e6d3]/50">
            &ldquo;Let noble thoughts come to us from every direction.&rdquo; — Rigveda
          </p>
        </div>

        {/* Stat strip — gives the wait a sense of scale */}
        <div className="mt-12 flex flex-wrap justify-center gap-x-16 gap-y-6 text-[#d4af37]">
          <div>
            <p className="text-4xl font-bold md:text-5xl">500+</p>
            <p className="text-sm uppercase tracking-widest text-[#f5e6d3]/60">Stories</p>
          </div>
          <div>
            <p className="text-4xl font-bold md:text-5xl">100+</p>
            <p className="text-sm uppercase tracking-widest text-[#f5e6d3]/60">Videos</p>
          </div>
          <div>
            <p className="text-4xl font-bold md:text-5xl">1000+</p>
            <p className="text-sm uppercase tracking-widest text-[#f5e6d3]/60">Years Covered</p>
          </div>
        </div>

        {/* Era timeline — quick preview of the ground it will cover */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {["वैदिक काल", "मौर्य-गुप्त काल", "मध्यकाल", "स्वतंत्रता संग्राम", "आधुनिक भारत"].map(
            (era) => (
              <span
                key={era}
                style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                className="rounded-full border border-[#0b3d91]/40 bg-[#0b3d91]/10 px-4 py-1.5 text-sm text-[#f5e6d3]/80"
              >
                {era}
              </span>
            )
          )}
        </div>

        {/* Feature Cards */}
        <div className="mt-20 grid w-full gap-10 md:grid-cols-3">
          <motion.div
            whileHover={{ scale: 1.03, y: -6 }}
            className="group relative overflow-hidden rounded-3xl border border-[#d4af37]/20 bg-[#2a150c]/60 p-10 backdrop-blur-xl transition hover:border-[#ff9933]/60 hover:shadow-[0_0_40px_-8px_rgba(255,153,51,0.4)]"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#ff9933] to-transparent opacity-70" />
            <FaHistory className="mx-auto mb-6 text-6xl text-[#ff9933]" />
            <h3 className="text-3xl font-bold" style={{ fontFamily: "'Yatra One', cursive" }}>
              History
            </h3>
            <p className="mt-4 text-lg text-[#f5e6d3]/70" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
              भारत के प्राचीन इतिहास, राजाओं, युद्धों और सभ्यताओं पर
              विस्तृत जानकारी।
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03, y: -6 }}
            className="group relative overflow-hidden rounded-3xl border border-[#d4af37]/20 bg-[#2a150c]/60 p-10 backdrop-blur-xl transition hover:border-[#d4af37]/60 hover:shadow-[0_0_40px_-8px_rgba(212,175,55,0.4)]"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-70" />
            <FaBookOpen className="mx-auto mb-6 text-6xl text-[#d4af37]" />
            <h3 className="text-3xl font-bold" style={{ fontFamily: "'Yatra One', cursive" }}>
              Articles
            </h3>
            <p className="mt-4 text-lg text-[#f5e6d3]/70" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
              इतिहास, संस्कृति, धर्म, राजनीति और ज्ञानवर्धक लेख।
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03, y: -6 }}
            className="group relative overflow-hidden rounded-3xl border border-[#d4af37]/20 bg-[#2a150c]/60 p-10 backdrop-blur-xl transition hover:border-[#0b3d91]/60 hover:shadow-[0_0_40px_-8px_rgba(11,61,145,0.4)]"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#0b3d91] to-transparent opacity-70" />
            <FaPlayCircle className="mx-auto mb-6 text-6xl text-[#0b3d91]" />
            <h3 className="text-3xl font-bold" style={{ fontFamily: "'Yatra One', cursive" }}>
              Videos
            </h3>
            <p className="mt-4 text-lg text-[#f5e6d3]/70" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
              Documentary Videos, इतिहास की कहानियाँ और शानदार
              विजुअल कंटेंट।
            </p>
          </motion.div>
        </div>

        {/* Why Hindigenous — added content, reasons to wait */}
        <div className="mt-20 w-full max-w-5xl">
          <h2
            style={{ fontFamily: "'Yatra One', cursive" }}
            className="text-3xl text-[#d4af37] md:text-4xl"
          >
            WHY HIND<span className="text-[#ff9933]">I</span>GENOUS?
          </h2>
          <div className="mt-8 grid gap-6 text-left md:grid-cols-3">
            <div className="group relative overflow-hidden rounded-2xl border border-[#0f5132]/30 bg-[#0f5132]/5 p-7 transition hover:-translate-y-1 hover:shadow-[0_0_30px_-5px_rgba(15,81,50,0.5)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#0f5132] to-transparent" />
              <FaLandmark className="mb-4 text-3xl text-[#3fae70]" />
              <p className="text-lg font-semibold text-[#f5e6d3]">प्रामाणिक स्रोत</p>
              <p className="mt-2 text-sm text-[#f5e6d3]/60" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
                हर कहानी शोध और प्रामाणिक ऐतिहासिक स्रोतों पर आधारित होगी।
              </p>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border border-[#0b3d91]/30 bg-[#0b3d91]/5 p-7 transition hover:-translate-y-1 hover:shadow-[0_0_30px_-5px_rgba(11,61,145,0.5)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#0b3d91] to-transparent" />
              <FaLanguage className="mb-4 text-3xl text-[#4d7fd6]" />
              <p className="text-lg font-semibold text-[#f5e6d3]">सरल भाषा</p>
              <p className="mt-2 text-sm text-[#f5e6d3]/60" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
                जटिल इतिहास को सरल और रोचक हिंदी में प्रस्तुत किया जाएगा।
              </p>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border border-[#ff9933]/30 bg-[#ff9933]/5 p-7 transition hover:-translate-y-1 hover:shadow-[0_0_30px_-5px_rgba(255,153,51,0.5)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#ff9933] to-transparent" />
              <FaScroll className="mb-4 text-3xl text-[#ff9933]" />
              <p className="text-lg font-semibold text-[#f5e6d3]">सांस्कृतिक गहराई</p>
              <p className="mt-2 text-sm text-[#f5e6d3]/60" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
                धर्म, दर्शन और परंपरा को उसके सही संदर्भ में समझाया जाएगा।
              </p>
            </div>
          </div>
        </div>

        {/* Social */}
        <div className="mt-24 flex gap-10 text-4xl">
          <a
            href="https://www.facebook.com/share/18CD1rKTzY/"
            target="_blank"
            className="rounded-full border border-[#d4af37]/30 p-5 transition hover:scale-110 hover:border-[#ff9933] hover:text-[#ff9933]"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://www.instagram.com/thehindigenous/"
            target="_blank"
            className="rounded-full border border-[#d4af37]/30 p-5 transition hover:scale-110 hover:border-[#d4af37] hover:text-[#d4af37]"
          >
            <FaInstagram />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            className="rounded-full border border-[#d4af37]/30 p-5 transition hover:scale-110 hover:border-[#7a1f1f] hover:text-[#ff5555]"
          >
            <FaYoutube />
          </a>
        </div>

        <div className="mt-10 flex items-center gap-3 text-[#d4af37]/50">
          <span className="h-px w-10 bg-[#d4af37]/30" />
          <span style={{ fontFamily: "'Yatra One', cursive" }} className="text-sm tracking-widest">
            HINDIGENOUS
          </span>
          <span className="h-px w-10 bg-[#d4af37]/30" />
        </div>

        <p className="mt-4 text-sm text-[#f5e6d3]/40">
          © 2026 Hindigenous • All Rights Reserved
        </p>
      </section>

      {/* Bottom temple-arch border pattern (mirrored) */}
      <svg
        className="absolute bottom-0 left-0 w-full rotate-180 opacity-40"
        height="28"
        viewBox="0 0 400 28"
        preserveAspectRatio="none"
      >
        <path
          d="M0,28 Q10,0 20,28 Q30,0 40,28 Q50,0 60,28 Q70,0 80,28 Q90,0 100,28 Q110,0 120,28 Q130,0 140,28 Q150,0 160,28 Q170,0 180,28 Q190,0 200,28 Q210,0 220,28 Q230,0 240,28 Q250,0 260,28 Q270,0 280,28 Q290,0 300,28 Q310,0 320,28 Q330,0 340,28 Q350,0 360,28 Q370,0 380,28 Q390,0 400,28"
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.5"
        />
      </svg>
    </main>
  );
}
