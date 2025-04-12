'use client'

import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import AutoScroll from 'embla-carousel-auto-scroll'
import Image from 'next/image'

export default function HeroCarousel({ slides }) {
  const [emblaRef] = useEmblaCarousel(
    { loop: true },
    [
      AutoScroll({
        playOnInit: true,
        stopOnInteraction: false,
        speed: 0.5,
        stopOnMouseEnter: true,
      })
    ]
  )

  return (
    <div className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {slides.map((slide, index) => (
            <div className="embla__slide" key={index}>
              <div className="embla__slide__inner">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={405}
                  height={484}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
