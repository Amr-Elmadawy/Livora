"use client";
import { useState } from "react";

const faqData = [
  {
    question: "How do I start a project with Form?",
    answer:
      "To begin, please contact us by email or our site form. We’ll set up an intro call to learn your needs and vision.",
  },
  {
    question: "Can I Meet The Team Online?",
    answer:
      "Yes, our team is happy to meet you virtually, making it simple to connect and share ideas from anywhere.",
  },
  {
    question: "What Types Of Spaces Do You Design?",
    answer:
      "We design homes, offices, and hotels, always custom-made to fit your goals, needs, and unique brand values.",
  },
  {
    question: "Does Form Work With Startups Too?",
    answer:
      "We enjoy helping new firms thrive! Our team crafts designs to launch your vision and support your growth.",
  },
];

export default function Faqs() {
  const [activeIndex, setActiveIndex] = useState(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const toggle = (index: any) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <section id="faqs">
      <div className="px-[8%] lg:px-[16%] py-20">
        <div className="text-center ">
          <span className="uppercase tracking-wide Rethink">
            Looking for answers?
          </span>
          <h3 className="text-4xl lg:text-6xl font-semibold DmSans mt-5">
            Frequently Asked Questions
          </h3>
          <p className="Rethink text-(--text-light) mt-5">
            Form is here to shape spaces you love, guiding every project with
            care, skill, and open client support for lasting design excellence.
          </p>
        </div>

        <div className="w-full mt-10">
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`border-b border-gray-300 pt-10 pb-5 transition-all duration-500 overflow-hidden
             ${activeIndex === index ? "" : ""}`}
            >
              <button
                className="flex justify-between items-center w-full text-left cursor-pointer focus:outline-none"
                onClick={() => toggle(index)}
              >
                <span className="text-lg md:text-2xl Rethink font-bold ">
                  {item.question}
                </span>
                {activeIndex === index ? (
                  <i className="bi bi-dash px-2 py-1 bg-(--prim) rounded-full text-xl md:text-3xl text-black transition-all duration-300"></i>
                ) : (
                  <i className="bi bi-plus px-2 py-1 bg-(--prim) rounded-full text-xl md:text-3xl text-black transition-all duration-300"></i>
                )}
              </button>

              <div
                className={`transition-all duration-500 ease-in-out ${activeIndex === index ? "max-h-75 opacity-100 py-3" : "max-h-0 opacity-0 py-0"}`}
              >
                <p className="DmSans font-medium text-base md:text-lg md:w-[70%] text-gray-300">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
