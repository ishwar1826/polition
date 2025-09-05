function About() {
  return (
    <section id="about" className="pt-16 md:pt-20 pb-16 md:pb-24">
      <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
        
        {/* Image */}
        <div className="relative">
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-orange-500/30 to-red-600/30 blur-xl" />
          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            <img
              className="w-full h-64 sm:h-80 md:h-[500px] lg:h-[650px] object-cover object-top"
              src="/images/leader2.png"
              alt="Leader portrait"
            />
          </div>
        </div>

        {/* Text + Signature */}
        <div className="text-center md:text-left">
          <p className="text-orange-500 font-semibold tracking-wider text-xs sm:text-sm">
            ABOUT POLITICIAN
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-5xl font-extrabold leading-snug md:leading-tight">
            We Can Work Together For
            <br className="hidden sm:block" />
            Create a Better Future.
          </h2>
          <p className="mt-6 text-sm sm:text-base text-white/70">
            The leader is eager to listen to the needs of the youth generation
            and to hear what solutions they have to the problems they are
            facing. He hopes to find solutions that will help them lead
            meaningful lives and make lasting change in the world.
          </p>
          <p className="mt-4 text-sm sm:text-base text-white/70">
            He believes that collaboration between the youth and leaders will
            create a better future for all.
          </p>

          {/* Signature Block */}
          <div className="mt-8 border-t ml-6 border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <h3 className="font-bold text-lg text-white">Robert Willum</h3>
              <p className="text-sm text-white/60">CEO & Founder of Manit</p>
            </div>
            <div>
              <img
                src="/images/s1.png"
                alt="Signature"
                className="h-8 sm:h-10 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
