"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import PhoneCall from "@/public/Images/phone-call.svg";

type navLinks = {
  label: string;
  href: string;
};
const navLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#Expertise" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Faq's", href: "#faqs" },
  { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const [isFixed, setIsFixed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsFixed(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div
      className={`w-full py-5 fixed top-0 left-0 z-50 transition-all duration-500 ${isFixed ? "bg-black/80 backdrop-blur-md shadow-lg" : "bg-transparent"}`}
    >
      <div
        className={`w-full transition-all duration-500 flex justify-between items-center ${isFixed ? "px-[8%] lg:px-[16%]" : "px-[8%] lg:px-[5%]"}  `}
      >
        {/* Desktop Logo */}
        <Link
          href={"/"}
          className="text-4xl lg:text-5xl  AudioWide font-bold text-white"
        >
          Liv<span className="text-(--prim-dark)">ora</span>
        </Link>
        {/* desktop nav */}
        <nav className="menu-link hidden lg:flex space-x-5 relative z-40">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-200 hover:text-(--prim-dark)  Rethink text-lg"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        {/* right Icon */}
        <div className="hidden md:flex gap-5 ">
          <Link
            href={"#"}
            className="flex items-center gap-2 group text-gray-200"
          >
            <Image
              src={PhoneCall}
              alt="Phone Call"
              width={20}
              height={20}
              className="invert"
            />
            <span className="Rethink font-semibold group-hover:text-white ">
              {" "}
              01148223725
            </span>
          </Link>
          <Link
            href={"#contact"}
            className="Rethink font-semibold px-4 py-2 rounded-full bg-white text-black
          hover:bg-(--prim) hover:text-white transition-colors duration-300 cursor-pointer"
          >
            Get In Touch
          </Link>
        </div>
        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center justify-between gap-4">
          <button
            className=" text-2xl focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className="ri-menu-line"></i>
          </button>
        </div>
      </div>
      {/* mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden flex flex-col   px-[8%] py-3 space-y-1 bg-black/80 backdrop-blur-md shadow-lg transition-all duration-300 border-t
         border-gray-500 mt-5 
         "
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-200 hover:text-(--prim-dark) font-medium rounded-md  Rethink 
               hover:bg-white hover:text-(prim-dark) p-2  transition-colors duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
