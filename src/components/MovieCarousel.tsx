import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MovieCard from "./MovieCard";
import { Movie, Series } from "../types";

interface MovieCarouselProps {
  title: string;
  items: (Movie | Series)[];
  isSeries?: boolean;
}

export default function MovieCarousel({ title, items, isSeries = false }: MovieCarouselProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === "left" 
        ? scrollLeft - clientWidth * 0.75 
        : scrollLeft + clientWidth * 0.75;
      
      rowRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth"
      });
    }
  };

  if (items.length === 0) return null;

  return (
    <div className="relative group/carousel mb-6 sm:mb-8 md:mb-10 px-4 sm:px-8 md:px-12 select-none" id={`carousel-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      {/* Header element */}
      <div className="flex items-end justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-base md:text-lg font-bold text-white tracking-wide border-l-2 border-red-600 pl-2 sm:pl-3 uppercase font-sans">
          {title}
        </h3>
        <a 
          href={isSeries ? "#series" : "#movies"} 
          className="text-[10px] sm:text-xxs text-red-500 hover:text-red-400 font-bold uppercase tracking-wider transition-colors"
        >
          See All
        </a>
      </div>

      {/* Carousel Track Container */}
      <div className="relative flex items-center">
        {/* Left scroll button */}
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-0 z-20 items-center justify-center hidden w-8 h-12 md:w-10 md:h-16 bg-black/75 hover:bg-red-600/90 text-white rounded-r-md transition opacity-0 group-hover/carousel:opacity-100 group-hover/carousel:flex -translate-x-4 stroke-[3] shadow-md cursor-pointer"
          aria-label="Scroll left"
          id={`scroll-left-${title.toLowerCase().replace(/\s/g, '-')}`}
        >
          <ChevronLeft size={24} />
        </button>

        {/* Scrollable Track */}
        <div
          ref={rowRef}
          className="flex items-center gap-3 sm:gap-4 overflow-x-auto overflow-y-hidden scrollbar-none py-2 px-1 w-full scroll-smooth"
          style={{ scrollbarWidth: 'none' }}
        >
          {items.map((item) => (
            <div key={item.id} className="flex-shrink-0">
              <MovieCard 
                item={item} 
                isSeries={isSeries || "seasons" in item} 
              />
            </div>
          ))}
        </div>

        {/* Right scroll button */}
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-0 z-20 items-center justify-center hidden w-8 h-12 md:w-10 md:h-16 bg-black/75 hover:bg-red-600/90 text-white rounded-l-md transition opacity-0 group-hover/carousel:opacity-100 group-hover/carousel:flex translate-x-4 stroke-[3] shadow-md cursor-pointer"
          aria-label="Scroll right"
          id={`scroll-right-${title.toLowerCase().replace(/\s/g, '-')}`}
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
