import KineticGrid from "@/src/components/ui/kinetic-grid";
import { CircularGallery, type GalleryItem } from "@/src/components/ui/circular-gallery-2";
import { ArrowRight, PhoneCall, ShieldCheck, Factory, Search } from "lucide-react";

const productItems: GalleryItem[] = [
  {
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80",
    text: "Stainless Steel Mesh",
  },
  {
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    text: "Sifter Sieves",
  },
  {
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    text: "Vibrating Screens",
  },
  {
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80",
    text: "Perforated Sheets",
  },
  {
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&q=80",
    text: "Industrial Filters",
  },
  {
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80",
    text: "Woven Wire Cloth",
  },
];

export default function Default() {
  return (
    <KineticGrid globalColor="default">
      {/* Top Navbar */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 py-5 md:px-12">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#033159] border border-[#95AFBF]/30 text-[#F2F2F2] shadow-lg">
            <Factory className="h-5 w-5 text-[#95AFBF]" />
          </div>
          <div>
            <span className="block text-base font-bold tracking-tight text-[#F2F2F2]">
              Indo German
            </span>
            <span className="block text-[10px] font-semibold tracking-wider text-[#95AFBF] uppercase">
              Wire Screen Co.
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#95AFBF]">
          <a href="#products" className="hover:text-[#F2F2F2] transition-colors">Products</a>
          <a href="#about" className="hover:text-[#F2F2F2] transition-colors">About Us</a>
          <a href="#applications" className="hover:text-[#F2F2F2] transition-colors">Applications</a>
          <a href="#contact" className="hover:text-[#F2F2F2] transition-colors">Contact</a>
        </div>

        <a
          href="tel:+919876543210"
          className="flex items-center gap-2 rounded-full border border-[#95AFBF]/30 bg-[#033159]/50 px-4 py-2 text-xs font-semibold text-[#F2F2F2] backdrop-blur-md hover:bg-[#073A59] transition-all"
        >
          <PhoneCall className="h-3.5 w-3.5 text-[#95AFBF]" />
          <span>Contact Sales</span>
        </a>
      </header>

      {/* Hero Header Section */}
      <div className="flex min-h-screen flex-col items-center justify-center px-6 pt-28 pb-12 text-center max-w-5xl mx-auto">
        {/* Sub-badge */}
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#95AFBF]/30 bg-[#033159]/40 px-5 py-2 text-xs font-bold tracking-widest text-[#95AFBF] backdrop-blur-md uppercase shadow-lg">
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
        <p className="mt-4 text-sm font-semibold tracking-wider text-[#95AFBF]/90 uppercase">
          Manufacturer & Supplier in Mumbai, India
        </p>

        {/* Detailed Paragraph */}
        <p className="mt-6 max-w-2xl text-base text-[#95AFBF] leading-relaxed font-normal">
          Indo German Wire Screen Co. manufactures stainless steel and special-alloy wire mesh, industrial sieves, vibrating screens, perforated sheets and custom mesh products for diverse industrial applications.
        </p>

        {/* Call to Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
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

      {/* Product Showcase Section using Circular Gallery */}
      <section id="products" className="relative py-16 px-6 max-w-7xl mx-auto text-center z-10">
        <div className="mb-8">
          <span className="text-xs font-bold tracking-widest text-[#95AFBF] uppercase">
            3D Interactive Showcase
          </span>
          <h2 className="text-3xl font-extrabold text-[#F2F2F2] sm:text-4xl mt-2">
            Explore Our Screening Products
          </h2>
          <p className="text-sm text-[#95AFBF] mt-2 max-w-lg mx-auto">
            Drag or scroll horizontally to inspect our industrial mesh and custom sieve manufacturing line.
          </p>
        </div>

        <div className="relative h-[550px] w-full rounded-2xl border border-[#95AFBF]/20 bg-[#033159]/20 backdrop-blur-sm overflow-hidden shadow-2xl">
          <CircularGallery
            items={productItems}
            bend={3}
            borderRadius={0.05}
            scrollEase={0.03}
          />
        </div>
      </section>
    </KineticGrid>
  );
}
