import React from "react";
import workBanner from "@/public/Images/work-banner-bg.jpg";
import Image from "next/image";
import partner1 from "@/public/Images/partner-1.webp";
import partner2 from "@/public/Images/partner-2.webp";
import partner3 from "@/public/Images/partner-3.webp";
import partner4 from "@/public/Images/partner-4.webp";
import partner5 from "@/public/Images/partner-5.webp";
import partner6 from "@/public/Images/partner-6.webp";

export default function WorkBanner() {
  return (
    <section className="relative  ">
      <div
        className="work-banner w-full h-screen relative flex justify-center items-center bg-no-repeat bg-center bg-cover"
        style={{ backgroundImage: `url(${workBanner.src})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="text-center relative z-10 text-white Rethink font-bold text-4xl md:text-5xl lg:text-8xl px-4 w-[80%] lg:w-[70%]">
          <h5>Transform your vision with Form’s expertise</h5>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6     ">
        <div className="md:border-r border-b border-(--text-light) p-10 opacity-50 transition-all duration-300 hover:opacity-100 cursor-pointer flex items-center justify-center">
          <Image src={partner1} alt="Partner 1" />
        </div>
        <div className="lg:border-r border-b border-(--text-light) p-10 opacity-50 transition-all duration-300 hover:opacity-100 cursor-pointer flex items-center justify-center">
          <Image src={partner2} alt="Partner 2" />
        </div>
        <div className="md:border-r border-b border-(--text-light) p-10 opacity-50 transition-all duration-300 hover:opacity-100 cursor-pointer flex items-center justify-center">
          <Image src={partner3} alt="Partner 3" />
        </div>
        <div className="lg:border-r border-b border-(--text-light) p-10 opacity-50 transition-all duration-300 hover:opacity-100 cursor-pointer flex items-center justify-center">
          <Image src={partner4} alt="Partner 4" />
        </div>
        <div className="md:border-r border-b border-(--text-light) p-10 opacity-50 transition-all duration-300 hover:opacity-100 cursor-pointer flex items-center justify-center">
          <Image src={partner5} alt="Partner 5" />
        </div>
        <div className=" border-b border-(--text-light) p-10 opacity-50 transition-all duration-300 hover:opacity-100 cursor-pointer flex items-center justify-center">
          <Image src={partner6} alt="Partner 6" />
        </div>
      </div>
    </section>
  );
}
