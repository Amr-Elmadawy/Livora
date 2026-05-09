import React from "react";
import ContactBg from "@/public/Images/contact.bg.jpg";

export default function Contact() {
  return (
    <section
      className=" bg-cover  bg-center h-screen  px-[8%] lg:px-[16%]  flex items-center justify-center lg:justify-end"
      id="contact"
      style={{ backgroundImage: `url(${ContactBg.src})` }}
    >
      <div className="bg-white p-10 rounded-lg w-110 ">
        <h2 className="text-black text-3xl lg:text-5xl Rethink font-bold mb-10">
          Have questions? Get in touch!
        </h2>
        <input
          type="text"
          placeholder="Name"
          className="text-black block mb-4 px-4 py-2 rounded-xl  font-medium outline-none border border-gray-500 w-full hover:border-(--prim) transition-colors duration-300    "
        />
        <input
          type="email"
          placeholder="Email"
          className="text-black block mb-4 px-4 py-2 rounded-xl  font-medium outline-none border border-gray-500 w-full hover:border-(--prim) transition-colors duration-300    "
        />
        <input
          type="subject"
          placeholder="Subject"
          className="text-black block mb-4 px-4 py-2 rounded-xl  font-medium outline-none border border-gray-500 w-full hover:border-(--prim) transition-colors duration-300    "
        />

        <textarea
          placeholder="Message"
          rows={5}
          className="text-black block mb-4 px-4 py-2 rounded-xl  font-medium outline-none hover:border-(--prim) transition-colors duration-300   border border-gray-500 w-full h-32 resize-none"
        />
        <button className="bg-(--prim) w-full text-white px-4 md:px-6 py-2 md:py-3 font-bold Rethink rounded-xl text-lg cursor-pointer hover:bg-[#a99246] transition-colors duration-300">
          Send Message
        </button>
      </div>
    </section>
  );
}
