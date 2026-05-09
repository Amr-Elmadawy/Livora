import React from "react";
import Image from "next/image";
import starShape from "@/public/Images/star-shapp.png";

export default function MarqueeSlider1() {
  return (
    <section className="py-6 bg-white overflow-hidden marquee">
      <div className="marquee__text flex items-center gap-10">

        <MarqueeItem text="Homes built for life" />
        <MarqueeItem text="Comfort crafted for living" />
        <MarqueeItem text="Spaces that grow with you" />
        <MarqueeItem text="Designed for lifelong comfort" />
        
        <MarqueeItem text="Homes built for life" />
        <MarqueeItem text="Comfort crafted for living" />
        <MarqueeItem text="Spaces that grow with you" />
        <MarqueeItem text="Designed for lifelong comfort" />

      </div>
    </section>
  );
}
function MarqueeItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-8 whitespace-nowrap">
      <h2 className="text-5xl font-bold marquee-text">{text}</h2>
      <Image src={starShape} alt="Star Shape" width={40} height={40} />
    </div>
  );
}
