"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const slides = [
  "/images/product-use-01.jpg",
  "/images/product-use-02.jpg",
  "/images/product-use-03.jpg",
  "/images/product-use-04.jpg",
];

export function ProductsSlideshow() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"idle" | "next" | "previous">("idle");
  const getSlideIndex = (offset: number) => (activeSlide + offset + slides.length) % slides.length;
  const farPreviousSlide = getSlideIndex(-2);
  const previousSlide = getSlideIndex(-1);
  const nextSlide = getSlideIndex(1);
  const farNextSlide = getSlideIndex(2);

  function showPrevious() {
    if (slideDirection !== "idle") {
      return;
    }

    setSlideDirection("previous");
  }

  function showNext() {
    if (slideDirection !== "idle") {
      return;
    }

    setSlideDirection("next");
  }

  function finishSlide() {
    if (slideDirection === "next") {
      setActiveSlide((current) => (current === slides.length - 1 ? 0 : current + 1));
    }

    if (slideDirection === "previous") {
      setActiveSlide((current) => (current === 0 ? slides.length - 1 : current - 1));
    }

    setSlideDirection("idle");
  }

  return (
    <div className={`products-slideshow products-slideshow--${slideDirection}`} aria-label="Sekiguchi Nori product imagery">
      <div className="products-slideshow-track" onTransitionEnd={finishSlide}>
        <div className="products-slide products-slide--far-previous" aria-hidden="true">
          <img src={slides[farPreviousSlide]} alt="" />
        </div>
        <div className="products-slide products-slide--previous" aria-hidden="true">
          <img src={slides[previousSlide]} alt="" />
        </div>
        <div className="products-slide products-slide--active">
          <img src={slides[activeSlide]} alt="" />
        </div>
        <div className="products-slide products-slide--next" aria-hidden="true">
          <img src={slides[nextSlide]} alt="" />
        </div>
        <div className="products-slide products-slide--far-next" aria-hidden="true">
          <img src={slides[farNextSlide]} alt="" />
        </div>
      </div>
      <div className="products-slideshow-controls">
        <button
          aria-label="Previous product image"
          className="products-slideshow-control products-slideshow-control--previous"
          onClick={showPrevious}
          type="button"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          aria-label="Next product image"
          className="products-slideshow-control products-slideshow-control--next"
          onClick={showNext}
          type="button"
        >
          <ChevronRight size={24} />
        </button>
      </div>
      <div className="products-slideshow-dots" aria-label="Product image position">
        {slides.map((slide, index) => (
          <button
            aria-label={`Show product image ${index + 1}`}
            className={index === activeSlide ? "is-active" : ""}
            key={slide}
            onClick={() => {
              if (slideDirection !== "idle" || index === activeSlide) {
                return;
              }

              setActiveSlide(index);
            }}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}
