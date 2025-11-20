import React, { RefObject } from "react";
import { Swiper } from "swiper";
import { handleNextSlide, handlePrevSlide } from "./swiperUtils";

interface CarouselControlsProps {
  swiperRef: RefObject<Swiper | null>;
  highlightedSlot: number;
  setHighlightedSlot: React.Dispatch<React.SetStateAction<number>>;
}

export const CarouselControls: React.FC<CarouselControlsProps> = ({
  swiperRef,
  highlightedSlot,
  setHighlightedSlot,
}) => {

  const styleButton = `w-fit cursor-pointer p-3 text-primary uppercase rounded-xl border-2 border-primary bg-reverse shadow-[0_8px_0_0_currentColor] transition-all ease-in-out duration-500 hover:shadow-[0_4px_0_0_currentColor] hover:translate-y-2 group select-none`

  return (
    <div className="absolute top-[22vh] w-full z-50">
      <div className="flex justify-between">
        <div
          onClick={() => handlePrevSlide(swiperRef, highlightedSlot, setHighlightedSlot)}
          className={`ms-10 cursor-pointer ${styleButton}`}
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className="rotate-180"
          >
            <path d="M2 16C2 18.7689 2.82109 21.4757 4.35943 23.778C5.89777 26.0803 8.08427 27.8747 10.6424 28.9343C13.2006 29.9939 16.0155 30.2712 18.7313 29.731C21.447 29.1908 23.9416 27.8574 25.8995 25.8995C27.8574 23.9416 29.1908 21.447 29.731 18.7313C30.2712 16.0155 29.9939 13.2006 28.9343 10.6424C27.8747 8.08427 26.0803 5.89777 23.778 4.35943C21.4757 2.82109 18.7689 2 16 2C12.287 2 8.72601 3.475 6.1005 6.1005C3.475 8.72601 2 12.287 2 16ZM8 15H20.15L14.57 9.393L16 8L24 16L16 24L14.57 22.573L20.15 17H8V15Z" />
          </svg>
        </div>

        <div
          onClick={() => handleNextSlide(swiperRef, highlightedSlot, setHighlightedSlot)}
          className={`me-10 cursor-pointer ${styleButton}`}
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M2 16C2 18.7689 2.82109 21.4757 4.35943 23.778C5.89777 26.0803 8.08427 27.8747 10.6424 28.9343C13.2006 29.9939 16.0155 30.2712 18.7313 29.731C21.447 29.1908 23.9416 27.8574 25.8995 25.8995C27.8574 23.9416 29.1908 21.447 29.731 18.7313C30.2712 16.0155 29.9939 13.2006 28.9343 10.6424C27.8747 8.08427 26.0803 5.89777 23.778 4.35943C21.4757 2.82109 18.7689 2 16 2C12.287 2 8.72601 3.475 6.1005 6.1005C3.475 8.72601 2 12.287 2 16ZM8 15H20.15L14.57 9.393L16 8L24 16L16 24L14.57 22.573L20.15 17H8V15Z" />
          </svg>
        </div>
      </div>
    </div>
  );
};
