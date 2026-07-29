"use client";
import { TimelineContent } from "@/src/components/ui/timeline-animation";
import { VerticalCutReveal } from "@/src/components/ui/vertical-cut-reveal";
import {
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Users,
  Globe,
  Award,
  Wrench,
  Layers,
  ArrowRight,
} from "lucide-react";
import { useRef } from "react";

const features = [
  {
    icon: Calendar,
    title: "30+ Years of Experience",
    desc: "Three decades of expertise in wire mesh and screening solutions.",
  },
  {
    icon: Wrench,
    title: "Custom Manufacturing",
    desc: "Made to drawing, sample or specification to match your exact requirement.",
  },
  {
    icon: Layers,
    title: "Wide Range of Materials",
    desc: "Stainless Steel, Carbon Steel, Special Alloys and Non-Ferrous Metals.",
  },
  {
    icon: Award,
    title: "Quality You Can Trust",
    desc: "Stringent quality checks at every stage of production and dispatch.",
  },
];

const stats = [
  {
    icon: Calendar,
    number: "1996",
    label: "Established",
    detail: "Built on trust since 1996 in Mumbai, India",
  },
  {
    icon: Users,
    number: "5000+",
    label: "Happy Clients",
    detail: "Serving industries across the globe",
  },
  {
    icon: Globe,
    number: "50+",
    label: "Countries",
    detail: "Global presence with reliable export supply",
  },
  {
    icon: ShieldCheck,
    number: "100%",
    label: "Quality Focus",
    detail: "Tested. Verified. Delivered with care.",
  },
];

export default function AboutSection1() {
  const heroRef = useRef<HTMLDivElement>(null);
  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.2,
        duration: 0.6,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: 30,
      opacity: 0,
    },
  };

  return (
    <section
      id="about"
      className="relative py-20 px-4 sm:px-8 lg:px-12 bg-[#F8FAFC] text-[#090C40] border-t border-[#95AFBF]/30 overflow-hidden"
      ref={heroRef}
    >
      {/* Subtle Mesh Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#073a590c_1px,transparent_1px),linear-gradient(to_bottom,#073a590c_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Sub-badge */}
        <div className="flex justify-center md:justify-start mb-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#033159]/10 border border-[#033159]/20 text-[#033159] text-xs font-bold tracking-widest uppercase shadow-sm">
            <ShieldCheck className="h-4 w-4 text-[#033159]" />
            <span>About Us • Manufacturer. Supplier. Solution Partner Since 1996.</span>
          </span>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading & Text Story */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#090C40] tracking-tight leading-tight">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.12}
                staggerFrom="first"
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 28,
                  delay: 0.1,
                }}
                containerClassName="text-[#090C40] leading-tight font-extrabold"
              >
                {"Trusted Manufacturer & Supplier of Premium Industrial Wire Mesh"}
              </VerticalCutReveal>
            </h2>

            <p className="text-[#334155] text-base sm:text-lg leading-relaxed font-normal">
              <strong className="text-[#090C40] font-semibold">Indo German Wire Screen Co.</strong> is a trusted manufacturer and supplier of premium quality wire mesh, sifter sieves, vibrating screens, perforated sheets and custom fabricated mesh products. Established in 1996 in Mumbai, India, we have built our reputation on precision manufacturing, consistent quality and reliable service.
            </p>

            <p className="text-[#334155] text-base leading-relaxed font-normal">
              From standard products to highly customized solutions, we serve diverse industries across India and export to 50+ countries with the same commitment to quality and customer satisfaction.
            </p>

            {/* Feature Highlights 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {features.map((feat, idx) => {
                const IconComponent = feat.icon;
                return (
                  <TimelineContent
                    key={feat.title}
                    animationNum={idx}
                    customVariants={revealVariants}
                    timelineRef={heroRef}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#95AFBF]/30 shadow-sm hover:shadow-md transition-all hover:border-[#033159]/40 group"
                  >
                    <div className="p-2.5 rounded-lg bg-[#033159]/10 text-[#033159] group-hover:bg-[#033159] group-hover:text-white transition-colors flex-shrink-0">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#090C40] mb-1 group-hover:text-[#033159] transition-colors">
                        {feat.title}
                      </h4>
                      <p className="text-xs text-[#64748B] leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </TimelineContent>
                );
              })}
            </div>

            {/* Action Link */}
            <div className="pt-2">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-xl bg-[#033159] px-6 py-3.5 text-sm font-semibold text-white shadow-xl hover:bg-[#090C40] hover:shadow-[#033159]/20 transition-all transform hover:-translate-y-0.5"
              >
                <span>Browse Product Catalog</span>
                <ArrowRight className="h-4 w-4 text-white" />
              </a>
            </div>
          </div>

          {/* Right Column: 4 Key Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:pt-4">
            {stats.map((st, idx) => {
              const StatIcon = st.icon;
              return (
                <TimelineContent
                  key={st.label}
                  animationNum={idx + 4}
                  customVariants={revealVariants}
                  timelineRef={heroRef}
                  className="flex flex-col justify-between p-6 rounded-2xl bg-white border border-[#95AFBF]/35 shadow-lg hover:shadow-2xl transition-all hover:border-[#033159]/50 group transform hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="p-2.5 rounded-xl bg-[#033159]/10 text-[#033159] group-hover:bg-[#033159] group-hover:text-white transition-colors">
                        <StatIcon className="h-5 w-5" />
                      </span>
                      <CheckCircle2 className="h-4 w-4 text-[#95AFBF]/60 group-hover:text-[#033159] transition-colors" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-extrabold text-[#090C40] tracking-tight mb-1 group-hover:text-[#033159] transition-colors">
                      {st.number}
                    </div>
                    <div className="text-sm font-bold text-[#073A59] mb-2 uppercase tracking-wider">
                      {st.label}
                    </div>
                  </div>
                  <p className="text-xs text-[#64748B] font-normal leading-relaxed border-t border-slate-100 pt-3">
                    {st.detail}
                  </p>
                </TimelineContent>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
