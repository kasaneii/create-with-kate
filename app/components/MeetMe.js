import React from 'react'
import Image from 'next/image'
import Marquee from 'react-fast-marquee'

export default function MeetMe() {
  return (
    <section className='overflow-hidden self-stretch h-screen section-bg-style section-border-style px-8 pt-16 pb-32 relative flex flex-col justify-center items-center gap-8'>
      <div className='flex flex-col justify-start items-center gap-4'>
        <div className='flex justify-center items-center gap-2.5'>
          <Image
            src='/images/asterisk.svg'
            alt='Asterisk icon used for highlighting important information'
            width={32}
            height={32}
          />
          <h3 className='meet-me-subheadline'>Meet your creative collaborator</h3>
        </div>
        <h1 className='heading-2'>Hello, I&apos;m <span>Kate Pearzel</span></h1>
      </div>

      <div className='relative flex flex-col justify-center items-center gap-2.5'>
        <div className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 '>
          <Marquee
            className="!overflow-x-visible text-center text-accent-10 text-[168px] font-extrabold tracking-[-0.02em]"
            speed={50}
            gradient={false}
            loop={0}
          >
            {/* Repeat the text multiple times */}
            {'create with kate '.repeat(10)} 
          </Marquee>
        </div>
        <Image
          src='/images/meet-me-id-pic.png'
          alt='Custom ID profile picture with blue to neon yellow gradient background, showcasing personal branding and modern visual style'
          width={402}
          height={628}
          className='relative'
        />
      </div>
    </section>
  )
}
