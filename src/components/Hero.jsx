import React from "react";
import ConcentricRings from "./ConcentricRings";
import { motion } from "framer-motion";
function Hero() {
  return (
    <section id="home" className="relative overflow-hidden  ">
      {/* angled dark shape */}
      <div className="pointer-events-none absolute -right-1/3 -top-20 h-[140%] w-[70%] rotate-[18deg] bg-gradient-to-b from-[#111217] to-[#1e2128]" />

      <div className="mx-auto grid max-w-7xl px-4 pt-16 md:pt-24 pb-16 md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-orange-500 font-semibold tracking-widest text-xs md:text-sm mb-3">
            WE ARE WAITING FOR YOU
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Lets Make The World
            <br />
            <span className="block">Great Again</span>
          </h1>
          <p className="mt-6 text-white/70 max-w-xl">
            We can start by taking small steps and making small changes that can
            have a big impact on the world.
          </p>
          <div className="mt-8">
            <a
              href="#campaign"
              className="inline-flex rounded-xl bg-gradient-to-tr from-orange-500 to-red-600 px-6 py-3 font-semibold shadow-lg shadow-orange-500/30"
            >
              JOIN THE CAMPAIGN
            </a>
          </div>
        </motion.div>

        {/* Right side image with concentric rings */}
        <div
          className="relative flex items-end justify-center"
        >
          <div className="absolute z-1 right-3 top-8">
            <ConcentricRings />
          </div>
          <img
            className="relative z-10 max-h-[520px] object-cover drop-shadow-[0_25px_40px_rgba(0,0,0,0.4)]"
            src="/images/leader.png"
            alt="Speaker at podium"
          />
        </div>
      </div>
    </section>
  );
}
export default Hero;