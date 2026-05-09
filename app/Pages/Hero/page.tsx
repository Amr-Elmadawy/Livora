"use client";
import React from "react";
import CountUp from "react-countup";


export default function Hero() {
  return (
    <section className=" relative  ">
      <div className="px-[8%] lg:px-[5%] hero-header  " id="home">
        <div className="w-full lg:w-1/2 hero-content ">
          <h1 className="text-5xl md:text-7xl font-semibold lg:w-full  Rethink">
            Strong foundations, lasting results
          </h1>
          <p className="w-full lg:w-1/2 mt-5  ">
            Our team crafts thoughtful, modern spaces that balance beauty,
            purpose, and sustainability for every client we serve.
          </p>
          <button
            className="px-8 py-4 bg-(--prim) rounded-full text-xl font-semibold mt-6  Rethink
          hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
          >
            Get Started
          </button>
        </div>
        <div className="hidden md:absolute bottom-0 right-0 bg-black rounded-md lg:flex flex-col mt-10 md:mt-0 p-10 space-y-5">
          <h2 className="text-5xl font-semibold">About our studio</h2>
          <p className="w-full md:w-3/4 text-(--text-light)">
            An architecture and interiors studio shaping unique, enduring spaces
            for clients to thrive.
          </p>
          <div className="grid grid-cols-3 gap-5 ">
            <div className="flex flex-col items-center">
                <h2 className="Rethink text-(--prim) text-4xl font-bold">
                    <CountUp start={0} end={73} duration={2} />+
                </h2>
                <p className="text-(--text-light)">Finished projects</p>
            </div>
            <div className="flex flex-col items-center">
                <h2 className="Rethink text-(--prim) text-4xl font-bold">
                    <CountUp start={0} end={1685} duration={2} />+
                </h2>
                <p className="text-(--text-light)">Satisfied clients</p>
            </div>
            <div className="flex flex-col items-center">
                <h2 className="Rethink text-(--prim) text-4xl font-bold">
                    <CountUp start={0} end={5} duration={2} />K
                </h2>
                <p className="text-(--text-light)">Dreams realized</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
