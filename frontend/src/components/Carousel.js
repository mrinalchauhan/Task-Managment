"use client";

import { useState, useEffect } from "react";

export default function Carousel() {
  // ✅ Local image array
  const images = ["/image1.jpg", "/image2.png", "/image3.png", "/image4.jpg" , "/image5.jpg"];
  const interval = 3000; // 3 seconds
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
   <div className="relative w-full h-[450px] sm:h-[500px] overflow-hidden  shadow-lg ">
      {/* Background Images */}
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`carousel-${index}`}
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Overlay for better contrast */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Centered Text */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white z-10">
        {/* <h1 className="text-5xl font-bold drop-shadow-lg">Welcome to Task Manager</h1>
        <p className="text-lg mt-4 text-gray-200">
          Organize, track, and achieve your goals efficiently
        </p> */}
      </div>

      {/* Optional gradient fade at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/70 to-transparent"></div>
    </div>
  );
}
