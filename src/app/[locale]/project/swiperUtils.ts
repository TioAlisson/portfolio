import { RefObject } from "react";
import { Swiper } from "swiper";

export const handleNextSlide = (
  swiperRef: RefObject<Swiper | null>,
  highlightedSlot: number,
  setHighlightedSlot: React.Dispatch<React.SetStateAction<number>>
) => {
  if (!swiperRef.current) return;

  const slidesPerView = swiperRef.current.params?.slidesPerView;
  if (typeof slidesPerView !== "number") return;

  const nextSlot = highlightedSlot + 1;
  if (nextSlot >= slidesPerView) {
    swiperRef.current.slideNext();
    setHighlightedSlot(0);
  } else {
    setHighlightedSlot(nextSlot);
  }
};

export const handlePrevSlide = (
  swiperRef: RefObject<Swiper | null>,
  highlightedSlot: number,
  setHighlightedSlot: React.Dispatch<React.SetStateAction<number>>
) => {
  if (!swiperRef.current) return;

  const slidesPerView = swiperRef.current.params?.slidesPerView;
  if (typeof slidesPerView !== "number") return;

  const prevSlot = highlightedSlot - 1;
  if (prevSlot < 0) {
    swiperRef.current.slidePrev();
    setHighlightedSlot(slidesPerView - 1);
  } else {
    setHighlightedSlot(prevSlot);
  }
};
