"use client";
import Image from "next/image";
import TestimonialBg from "@/public/Images/testimonials-bg.jpg";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import TestimonialCard1 from "@/public/Images/testimonials-1.jpg";
import TestimonialCard2 from "@/public/Images/testimonials-2.jpg";

const testimonialsData = [
  {
    id: 1,
    name: "John Doe",
    role: "CEO, Company Inc.",
    content:
      "I absolutely love my the new modern living room! The clean lines, a neutral tones, and minimalist interior create such a calming & stylish atmosphere. Highly recommend their modern interior design services!”",
    image: TestimonialCard1,
  },
  {
    id: 2,
    name: "olivia Peterson",
    role: "Co Founder, Startup Co.",
    content:
      "“A wonderful experience! They knew what they were doing and were incredibly knowledgeable throughout the process.”",
    image: TestimonialCard2,
  },
];

export default function Testimonial() {
  return (
    <section id="testimonials">
      <div className="px-[8%] lg:px-[16%] py-20">
        <div className="flex flex-col-reverse lg:flex-row   gap-10">
          <div className="relative w-full lg:w-1/2  flex-1">
            <Image
              src={TestimonialBg}
              alt="Testimonial"
              className="rounded-lg object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-black/20 rounded-lg" />
          </div>
          <div className="w-full lg:w-1/2 flex-1  ">
            <div className="flex flex-col ">
              <h2 className="text-(--text-light) font-semibold Rethink text-xl uppercase tracking-wide">
                Our clients say
              </h2>
              <p className="Rethink text-5xl lg:text-6xl font-semibold mt-5 tracking-wide">
                Here’s What{" "}
                <span className="text-(--prim)">warm words our clients</span>{" "}
                Say
              </p>
              <div className="flex flex-col lg:flex-row lg:items-center gap-5 mt-10">
                <span className="text-7xl">4.80</span>
                <div className="flex-col flex lg:items-center w-fit">
                  <div className="flex items-center gap-1 bg-(--prim) px-2 py-1 rounded">
                    {[...Array(5)].map((_, index) => (
                      <svg
                        key={index}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4 text-white"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                  <p>2,688 reviews</p>
                </div>
                <p className="Rethink">
                  From concept to reality, the team turned my vision into a
                  stunning, livable space. I couldn’t be happier with this!
                </p>
              </div>
            </div>

            <div className="mt-10">
              <Swiper
                slidesPerView={1}
                spaceBetween={0}
                modules={[Autoplay]}
                autoplay={{ delay: 2000, disableOnInteraction: false }}
                loop={true}
                speed={1500}
              >
                {testimonialsData.map((testimonial) => (
                  <SwiperSlide key={testimonial.id}>
                    <div className="bg-(--light)  rounded-lg ">
                      <p className="text-(--text-dark) font-medium Rethink text-xl">
                        {testimonial.content}
                      </p>
                      <div className="flex items-center mt-4">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="ml-4">
                          <h3 className="text-lg font-semibold">
                            {testimonial.name}
                          </h3>
                          <p className="text-(--text-light)">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
