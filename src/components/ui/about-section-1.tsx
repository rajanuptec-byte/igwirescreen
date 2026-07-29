"use client";
import { TimelineContent } from "@/src/components/ui/timeline-animation";
import { VerticalCutReveal } from "@/src/components/ui/vertical-cut-reveal";
import {
  ShieldCheck,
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
        delay: i * 0.15,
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
      className="relative py-24 px-4 sm:px-8 lg:px-12 bg-[#F8FAFC] text-[#090C40] border-t border-[#95AFBF]/30 overflow-hidden"
      ref={heroRef}
    >
      {/* Subtle Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#073a590c_1px,transparent_1px),linear-gradient(to_bottom,#073a590c_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Centered Sub-badge */}
        <div className="flex justify-center mb-5">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#033159]/10 border border-[#033159]/20 text-[#033159] text-xs font-bold tracking-widest uppercase shadow-sm">
            <ShieldCheck className="h-4 w-4 text-[#033159]" />
            <span>ABOUT US • MANUFACTURER. SUPPLIER. SOLUTION PARTNER SINCE 1996.</span>
          </span>
        </div>

        {/* Centered Main Title */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#090C40] tracking-tight leading-tight max-w-4xl mx-auto mb-6">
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
            containerClassName="text-[#090C40] leading-tight font-extrabold justify-center text-center"
          >
            {"Trusted Manufacturer & Supplier of Premium Industrial Wire Mesh"}
          </VerticalCutReveal>
        </h2>

        {/* Centered Detailed Paragraphs */}
        <div className="max-w-3xl mx-auto space-y-4 mb-16 text-[#334155] text-base sm:text-lg leading-relaxed font-normal">
          <p>
            <strong className="text-[#090C40] font-semibold">Indo German Wire Screen Co.</strong> is a trusted manufacturer and supplier of premium quality wire mesh, sifter sieves, vibrating screens, perforated sheets and custom fabricated mesh products. Established in 1996 in Mumbai, India, we have built our reputation on precision manufacturing, consistent quality and reliable service.
          </p>
          <p className="text-sm sm:text-base text-[#64748B]">
            From standard products to highly customized solutions, we serve diverse industries across India and export to 50+ countries with the same commitment to quality and customer satisfaction.
          </p>
        </div>

        {/* INLINE STATS ROW - NO CARD BACKGROUND / NO BORDER / NO SHADOW (MATCHES REFERENCE SCREENSHOT) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16 max-w-5xl mx-auto">
          {stats.map((st, idx) => {
            const StatIcon = st.icon;
            return (
              <TimelineContent
                key={st.label}
                animationNum={idx}
                customVariants={revealVariants}
                timelineRef={heroRef}
                className="flex flex-col items-center text-center p-2 group"
              >
                <div className="p-3.5 rounded-2xl bg-[#033159]/10 text-[#033159] group-hover:bg-[#033159] group-hover:text-white transition-colors mb-3">
                  <StatIcon className="h-7 w-7" />
                </div>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#090C40] tracking-tight mb-1 group-hover:text-[#033159] transition-colors">
                  {st.number}
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#033159] mb-1 uppercase tracking-wider">
                  {st.label}
                </div>
                <p className="text-xs text-[#64748B] font-normal leading-relaxed max-w-[200px]">
                  {st.detail}
                </p>
              </TimelineContent>
            );
          })}
        </div>

        {/* INLINE FEATURES ROW - SEAMLESS MINIMAL DESIGN */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 max-w-5xl mx-auto">
          {features.map((feat, idx) => {
            const IconComponent = feat.icon;
            return (
              <TimelineContent
                key={feat.title}
                animationNum={idx + 4}
                customVariants={revealVariants}
                timelineRef={heroRef}
                className="flex flex-col items-center text-center p-3 group"
              >
                <div className="p-3 rounded-xl bg-[#033159]/10 text-[#033159] group-hover:bg-[#033159] group-hover:text-white transition-colors mb-3">
                  <IconComponent className="h-6 w-6" />
                </div>
                <h4 className="text-sm font-bold text-[#090C40] mb-1.5 group-hover:text-[#033159] transition-colors">
                  {feat.title}
                </h4>
                <p className="text-xs text-[#64748B] leading-relaxed max-w-[220px]">
                  {feat.desc}
                </p>
              </TimelineContent>
            );
          })}
        </div>

        {/* Centered CTA Button */}
        <div className="pt-2">
          <a
            href="#products"
            className="inline-flex items-center gap-2 rounded-xl bg-[#033159] px-7 py-3.5 text-sm font-semibold text-white shadow-xl hover:bg-[#090C40] hover:shadow-[#033159]/20 transition-all transform hover:-translate-y-0.5"
          >
            <span>Browse Product Catalog</span>
            <ArrowRight className="h-4 w-4 text-white" />
          </a>
        </div>
      </div>
    </section>
  );
}
