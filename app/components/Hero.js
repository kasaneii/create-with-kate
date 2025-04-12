'use client'

import React from 'react'
import Button from './UI/Button'
import HeroCarousel from './UI/HeroCarousel'
import Image from 'next/image'

const slides =[
  {
    src: '/images/project-banner-hero-images/groovy-website.png', alt: 'Groovy Paddle e-commerce website design for creative pickleball paddles with responsive layout',
  },
  {
    src: '/images/project-banner-hero-images/pink-parlour-asia-website.png', alt: 'Pink Parlour beauty service website mockup with booking functionality and responsive design',
  },
  {
    src: '/images/project-banner-hero-images/iemop-website.png', alt: 'IEMOP corporate website design for electricity market operations in the Philippines',
  },
  {
    src: '/images/project-banner-hero-images/techsourcify-website.png', alt: 'Techsourcify outsourcing and software development website mockup with modern UI',
  },
  {
    src: '/images/project-banner-hero-images/upcountry-manpower-agency-website.png', alt: 'Upcountry manpower agency website design for overseas job placement and recruitment',
  },
  {
    src: '/images/project-banner-hero-images/maxsupport-website.png', alt: 'Maxsupport recruitment agency website mockup for connecting Filipinos with overseas jobs',
  },
]

export default function Hero() {
  return (
    <section className='self-stretch px-8 py-16 relative section-bg-style section-border-style flex flex-col justify-center items-center gap-16 overflow-hidden'>
      <div className='self-stretch grid grid-cols-3 pr-8 gap-8 relative'>
        <Image
          src="/images/hero-background-pattern.png"
          alt="Subtle background pattern with dot grid used in the hero section to add visual texture"
          width={800}
          height={555}
          className='absolute -top-16 -right-8'
        />
        <div className='col-span-2 flex flex-col justify-center items-start gap-8'>
          <div className='flex flex-col justify-start items-start gap-3'>
            <p className='text-intro'>Hi there, I&apos;m Kate 👋</p>
            <h1 className="heading-1">
              I’m a{' '}
              <span className="relative inline-block">
                <span className="absolute inset-0 w-full h-full z-0 bg-gradient-to-r from-[#dae550] to-white/0" />
                <span className="relative z-10">Front-End Developer</span>
              </span>{' '}
              & <span className="relative inline-block">
                <span className="absolute inset-0 w-full h-full z-0 bg-gradient-to-r from-[#1d64ff]/70 to-white/0" />
                <span className="relative z-10">Web Designer</span>
              </span>{' '}
              passionate about crafting sleek, user-friendly digital experiences.
            </h1>
            <p className='pt-4 text-lg-medium'>Let’s create something amazing together.</p>
          </div>

          <div className='self-stretch flex justify-start items-center gap-5'>
            <Button label="Work with me" size="md" variant="primary" />
            <Button label="View my work" size="md" variant="secondary" />
          </div>
        </div>
        <div className='col-span-1'></div>
      </div>

      <HeroCarousel
        slides={slides}
      />
    </section>
  )
}
