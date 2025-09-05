// components/ProfessionalCarousel.tsx
"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { slides } from './data/slides'; // Use the same slide data as before

// Animation variants for a subtle fade and slide effect
const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.8,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
    scale: 0.8,
    zIndex: 0,
  }),
};

const ProfessionalCarousel = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const totalSlides = slides.length;

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setActiveSlide((prev) => {
      const nextIndex = prev + newDirection;
      if (nextIndex < 0) return totalSlides - 1;
      if (nextIndex >= totalSlides) return 0;
      return nextIndex;
    });
  };

  // Auto-advance logic for a hands-free experience
  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 8000); // Advances every 8 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full overflow-hidden min-h-[600px] flex items-center justify-center bg-gray-50">
      <div className="relative w-full max-w-7xl h-full flex justify-center items-center">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={activeSlide}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 200, damping: 25 },
              opacity: { duration: 0.2 },
              scale: { duration: 0.4 },
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 md:w-3/5 lg:w-2/3 h-[500px] rounded-2xl shadow-xl flex items-center justify-center bg-white p-6"
          >
            {/* The content of the active slide */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full">
              {/* Left Side: Product Image */}
              <div className="relative w-full h-full">
                <Image
                  src={slides[activeSlide].image}
                  alt={slides[activeSlide].title}
                  fill
                  style={{ objectFit: 'contain' }}
                  priority={true}
                />
              </div>
              {/* Right Side: Text & Buttons */}
              <div className="flex flex-col justify-center text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  {slides[activeSlide].title}
                </h2>
                <p className="text-gray-600 text-base md:text-lg mb-6">
                  {slides[activeSlide].description}
                </p>
                <button className="px-8 py-3 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-colors duration-300">
                  Shop Now
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Manual Navigation Controls */}
      <button
        onClick={() => paginate(-1)}
        className="absolute left-4 z-10 p-3 text-black transition-all hover:scale-110"
      >
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={() => paginate(1)}
        className="absolute right-4 z-10 p-3 text-black transition-all hover:scale-110"
      >
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Navigation Dots */}
      <div className="absolute bottom-12 z-10 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > activeSlide ? 1 : -1);
              setActiveSlide(index);
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === activeSlide ? 'bg-black w-6' : 'bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProfessionalCarousel;