import KineticGrid from "@/src/components/ui/kinetic-grid";
import { CircularGallery, type GalleryItem } from "@/src/components/ui/circular-gallery-2";
import { AnimatedNavFramer } from "@/src/components/ui/navigation-menu";
import AboutSection1 from "@/src/components/ui/about-section-1";
import { ArrowRight, ShieldCheck, Search } from "lucide-react";

// Local wire mesh product images to prevent WebGL cross-origin (CORS) image blocking
const wireMeshProducts: GalleryItem[] = [
  {
    image: "/images/products/woven-wire-mesh.jpg",
    text: "Woven Wire Mesh",
  },
  {
    image: "/images/products/ss-wire-mesh.jpg",
    text: "SS Wire Mesh",
  },
  {
    image: "/images/products/welded-wire-mesh.jpg",
    text: "Welded Wire Mesh",
  },
  {
    image: "/images/products/fine-wire-mesh.jpg",
    text: "Fine & Micron Mesh",
  },
  {
    image: "/images/products/crimped-wire-mesh.jpg",
    text: "Crimped Wire Mesh",
  },
  {
    image: "/images/products/circular-wire-mesh.jpg",
    text: "Circular Wire Mesh",
  },
  {
    image: "/images/products/brass-wire-mesh.jpg",
    text: "Brass Wire Mesh",
  },
  {
    image: "/images/products/hexagonal-wire-mesh.jpg",
    text: "Hexagonal Wire Mesh",
  },
];

export default function Default() {
  return (
    <KineticGrid globalColor="default">
      {/* Floating Animated Navigation Menu */}
      <AnimatedNavFramer />

      {/* Hero Header Section */}
      <div className="flex flex-col items-center justify-center px-6 pt-36 sm:pt-44 pb-4 text-center max-w-5xl mx-auto">
        {/* Sub-badge */}
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#95AFBF]/30 bg-[#033159]/40 px-5 py-2 text-xs font-bold tracking-widest text-[#95AFBF] backdrop-blur-md uppercase shadow-lg">
          <ShieldCheck className="h-4 w-4 text-[#95AFBF]" />
          <span>MANUFACTURER • SUPPLIER • CUSTOM FABRICATOR</span>
        </span>

        {/* Main Headline */}
        <h1 className="text-4xl font-extrabold tracking-tight text-[#F2F2F2] sm:text-6xl lg:text-7xl leading-tight sm:leading-none">
          Industrial Wire Mesh,
          <span className="block mt-2 text-[#95AFBF] font-light">
            Sifter Sieves & Screening Products
          </span>
        </h1>

        {/* Location Tagline */}
        <p className="mt-3 text-sm font-semibold tracking-wider text-[#95AFBF]/90 uppercase">
          Manufacturer & Supplier in Mumbai, India
        </p>

        {/* Detailed Paragraph */}
        <p className="mt-4 max-w-2xl text-base text-[#95AFBF] leading-relaxed font-normal">
          Indo German Wire Screen Co. manufactures stainless steel and special-alloy wire mesh, industrial sieves, vibrating screens, perforated sheets and custom mesh products for diverse industrial applications.
        </p>

        {/* Call to Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#products"
            className="flex items-center gap-2 rounded-xl bg-[#95AFBF] px-6 py-3.5 text-sm font-semibold text-[#090C40] hover:bg-[#F2F2F2] shadow-xl hover:shadow-[#95AFBF]/20 transition-all transform hover:-translate-y-0.5"
          >
            <Search className="h-4 w-4" />
            <span>Find the Right Products</span>
          </a>
          <a
            href="#quote"
            className="flex items-center gap-2 rounded-xl border border-[#95AFBF]/40 bg-[#033159]/40 px-6 py-3.5 text-sm font-semibold text-[#F2F2F2] hover:bg-[#073A59]/70 backdrop-blur-md transition-all shadow-md"
          >
            <span>Request A Technical Quote</span>
            <ArrowRight className="h-4 w-4 text-[#95AFBF]" />
          </a>
        </div>
      </div>

      {/* CircularGallery displaying local Wire Mesh Product images */}
      <section id="products" className="relative pt-0 pb-12 w-full z-10">
        <div className="relative h-[460px] sm:h-[520px] w-full overflow-hidden">
          <CircularGallery
            items={wireMeshProducts}
            bend={-3}
            borderRadius={0.05}
            scrollEase={0.03}
          />
        </div>
      </section>

      {/* Integrated About Section with Vertical Cut Reveal & Timeline Animation */}
      <AboutSection1 />
    </KineticGrid>
  );
}
