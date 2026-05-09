import React from "react";
import Image from "next/image";
import expertise1 from "@/public/Images/expertise-1.jpg";
import expertise2 from "@/public/Images/expertise-2.jpg";
import expertise3 from "@/public/Images/expertise-3.jpg";

const expertiseData = [
  {
    id: 1,
    image: expertise1,
    title: "Modern facade",
    description: "Sleek lines meet reflective glass",
  },
  {
    id: 2,
    image: expertise2,
    title: "Structural craft",
    description: "Building frameworks with precision",
  },
  {
    id: 3,
    image: expertise3,
    title: "Project lead",
    description: "Guiding vision through expertise",
  },
];

export default function Expertise() {
  return (
    <section className="px-[8%] lg:px-[16%] py-20 pt-30" id="Expertise">
      <div className="flex flex-col items-center justify-center">
        <h3 className="text-lg font-semibold Rethink text-center text-(--text-light) uppercase mb-5">
          Our distinctive expertise
        </h3>
        <p className="text-5xl md:text-6xl lg:text-8xl font-bold DmSans w-full  text-center">
          Designing and shaping unique spaces
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20 ">
        {expertiseData.map((item) => (
          <div
            key={item.id}
            className="p-6 cursor-pointer group border border-gray-200/20 rounded-lg flex flex-col items-center justify-center text-center overflow-hidden"
          >
            <div>
              <h4 className="font-semibold Rethink text-2xl">{item.title}</h4>
              <p className="DmSans text-gray-200/50 mb-4">{item.description}</p>
            </div>

            <div className="overflow-hidden rounded">
              <Image
                src={item.image}
                alt={item.title}
                className=" group-hover:scale-110 transition-transform ease-in-out  duration-500 "
              />
            </div>
            <button
              className="Rethink w-full border border-gray-200/20 hover:bg-gray-200/20 transition-all duration-300
             py-3 font-medium text-lg mt-5 flex items-center justify-center cursor-pointer"
            >
              Learn More
              <i className="bi bi-arrow-right ml-2"></i>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
