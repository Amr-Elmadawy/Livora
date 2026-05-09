import React from "react";
import Image from "next/image";
import about1 from "@/public/Images/About-1.jpg";
import about2 from "@/public/Images/About-2.jpg";
import about3 from "@/public/Images/About-3.jpg";

export default function About() {
  return (
    <section className="px-[8%] lg:px-[16%] py-20" id="about">
      <div className="flex flex-col items-center justify-center">
        <h3 className="text-lg font-semibold Rethink text-center text-(--text-light) uppercase">
          Designing spaces for living
        </h3>
        <p className="text-5xl md:text-7xl font-bold Rethink w-full md:w-2/3 text-center">
          We craft spaces with intention and care
        </p>
      </div>

      <div className="mt-20 about-wrap">
        <div className="about-content flex flex-col lg:flex-row items-center gap-10 justify-between w-full">
          <div className="w-full lg:w-1/2">
            <div className="w-full lg:w-[90%]">
              <Image
                src={about1}
                alt="About Image"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2 flex justify-end">
            <div className="w-full lg:w-[90%] ">
              <h2 className="text-3xl md:text-5xl Rethink font-semibold ">
                Transforming spaces with creative vision
              </h2>
              <p className="mt-5 text-(--text-light) Rethink">
                Form  blends vision and detail to make every space unique and
                thoughtful. Our team is driven by a passion to create places
                where people can thrive, connect, and grow together.
              </p>
            </div>
          </div>
        </div>
        <div className="about-content flex flex-col-reverse lg:flex-row items-center gap-10 justify-between w-full mt-20">
          <div className="w-full lg:w-1/2 ">
            <h2 className="text-3xl md:text-5xl Rethink font-semibold ">
              Elevating spaces with thoughtful design
            </h2>
            <p className="mt-5 text-(--text-light) Rethink">
              At Form , we believe in building for people and the planet. Our
              work brings together sustainable ideas and timeless beauty,
              creating places that last for years.
            </p>
          </div>
          <div className="w-full lg:w-1/2 flex justify-end">
            <div className="w-full lg:w-[90%]">
              <Image
                src={about2}
                alt="About Image"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
        <div className="about-content flex flex-col lg:flex-row items-center gap-10 justify-between w-full mt-20">
          <div className="w-full lg:w-1/2">
            <div className="w-full lg:w-[90%]">
              <Image
                src={about3}
                alt="About Image"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2 flex justify-end">
            <div className="w-full lg:w-[90%] ">
              <h2 className="text-3xl md:text-5xl Rethink font-semibold ">
                Inventing new ways to shape the future
              </h2>
              <p className="mt-5 text-(--text-light) Rethink">
                We value close teamwork and open creative minds. Our designers
                and architects work hand in hand with clients to achieve spaces
                that feel both fresh and lasting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
