import React from "react";
import Image from "next/image";
import Gallery1 from "@/public/Images/gallery-1.jpg";
import Gallery2 from "@/public/Images/gallery-2.jpg";
import Gallery3 from "@/public/Images/gallery-3.jpg";
import Gallery4 from "@/public/Images/gallery-4.jpg";
import Gallery5 from "@/public/Images/gallery-5.jpg";
import Gallery6 from "@/public/Images/gallery-6.jpg";

const galleryImages = [
  { id: 1, src: Gallery1, alt: "Gallery Image 1" },
  { id: 2, src: Gallery2, alt: "Gallery Image 2" },
  { id: 3, src: Gallery3, alt: "Gallery Image 3" },
  { id: 4, src: Gallery4, alt: "Gallery Image 4" },
  { id: 5, src: Gallery5, alt: "Gallery Image 5" },
  { id: 6, src: Gallery6, alt: "Gallery Image 6" },
];

export default function Gallery() {
  return (
    <section className="py-20">
      <div className="mb-5 Rethink text-center text-2xl font-semibold">
        <h3>
          Follow us on{" "}
          <span className="text-(--prim-dark) font-bold underline">Instagram</span>
        </h3>
      </div>
      <div className="grid grid-cols-3  lg:grid-cols-6 gap-3">
        {galleryImages.map((image) => (
          <div key={image.id} className="w-full h-auto ">
            <Image
              src={image.src}
              alt={image.alt}
              layout="responsive"
              objectFit="cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
