import Link from "next/link";
import React from "react";

const Links = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#Expertise" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact Us", href: "#contact" },
];

export default function Footer() {
  return (
    <footer>
      <div className="px-[8%] lg:px-[16%] ">
        <div className="py-10 border-b border-gray-300 flex flex-col lg:flex-row  justify-between gap-10 w-full">
          <div className="w-full lg:w-[50%]">
            <Link
              href={"/"}
              className="text-4xl lg:text-5xl  AudioWide font-bold text-white"
            >
              Liv<span className="text-(--prim-dark)">ora</span>
            </Link>

            <p className="text-gray-200 my-5 Rethink  ">
              Form  is an architecture and design studio crafting inspired
              spaces. We create sustainable, bespoke environments that reflect
              client values and vision.
            </p>
            <div className="flex gap-3  items-center  ">
              <div
                className="flex justify-center items-center gap-2  text-gray-200 transition-all duration-300 hover:-translate-y-1 cursor-pointer
                rounded-full border border-gray-300 w-9 h-9"
              >
                <i className="bi bi-facebook  "></i>
              </div>
              <div className="flex justify-center   items-center gap-2  text-gray-200 transition-all duration-300 hover:-translate-y-1  rounded-full border border-gray-300 w-9 h-9 cursor-pointer">
                <i className="bi bi-twitter  "></i>
              </div>
              <div className="flex justify-center items-center gap-2  text-gray-200 transition-all duration-300 hover:-translate-y-1  rounded-full border border-gray-300 w-9 h-9 cursor-pointer">
                <i className="bi bi-instagram  "></i>
              </div>
              <div className="flex justify-center items-center gap-2  text-gray-200 transition-all duration-300 hover:-translate-y-1  rounded-full border border-gray-300  w-9 h-9 cursor-pointer">
                <i className="bi bi-whatsapp  "></i>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row  justify-between gap-5 lg:w-[30%] w-full">
            <div className="flex-1 lg:flex-none">
              <h3 className="font-bold Rethink text-2xl mb-3">Links</h3>
              <div className="flex flex-col gap-2  ">
                {Links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-gray-200 hover:text-white transition-all duration-300  hover:ml-2   Rethink  "
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex-1 lg:flex-none">
              <h3 className="font-bold Rethink text-2xl mb-3">Top Products</h3>
              <div className="flex flex-col gap-2  ">
                {[
                  { label: "Chairs" },
                  { label: "Sofas" },
                  { label: "Tables" },
                  { label: "Dresser" },
                  { label: "Storage" },
                ].map((product) => (
                  <Link
                    key={product.label}
                    href={`#${product.label.toLowerCase()}`}
                    className="text-gray-200 hover:text-white transition-all duration-300  hover:ml-2   Rethink  "
                  >
                    {product.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-[20%]">
            <h3 className="font-bold Rethink text-2xl mb-3">Contact</h3>

            <div>
              {" "}
              <Link
                href="mailto:info@livora.com"
                className=" mb-5 text-gray-400 hover:text-white transition-all duration-500 text-lg   Rethink  "
              >
                info@livora.com
              </Link>
            </div>
            <span className="text-gray-200 text-lg  Rethink w-full ">
              New York — 245 West 29th Street, Suite 1201, NY 1000
            </span>
          </div>
        </div>
        <div className="flex justify-center p-6">
          <span className="text-center text-xl text-gray-400 Rethink ">
            &copy; 2026 Livora. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
