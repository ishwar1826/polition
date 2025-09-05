import { Target, Users, HandHeart, Sprout } from "lucide-react";

function Features() {
  const items = [
    {
      icon: Target,
      label: "Our Mission",
      desc: "We work to create lasting impact.",
    },
    {
      icon: Users,
      label: "Campaign Events",
      desc: "Participate in meaningful activities.",
    },
    {
      icon: HandHeart,
      label: "Make Donation",
      desc: "Support us with your generosity.",
    },
    { icon: Sprout, label: "Join Volunteer", desc: "Be part of the change." },
  ];

  return (
    <section id="campaign" className="relative -mt-8 ">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 rounded-3xl bg-[#12141a] p-3 md:p-6 border border-white/5 shadow-2xl shadow-black/30">
          {items.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="group flex flex-col items-center justify-center rounded-2xl bg-[#0e1015] px-4 py-8 border border-white/5 
                        hover:border-white/10 hover:scale-105 transition-all duration-300 "
            >
              <Icon className="mb-3 h-8 w-8 opacity-90" />
              <p className="text-center font-semibold">{label}</p>
              {/* Hidden text, only appears on hover */}
              <p className="text-sm text-gray-400 mt-2 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-20 transition-all duration-300 overflow-hidden text-center">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
