import React from 'react'
import Image from 'next/image'

export default function AboutMe() {
  return (
    <section className='overflow-hidden self-stretch section-bg-style section-border-style px-8 pt-16 pb-32 relative flex flex-col justify-center items-center gap-8'>
      <div className='flex flex-col justify-start items-center gap-4'>
        <h4 className='section-subheading'>About me</h4>
        <h2 className='section-title'>What i can bring to your team</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 p-6 md:p-12 bg-[#f7f9fa] rounded-2xl max-w-6xl mx-auto">
        {/* Quote Section */}
        <div className="p-6 bg-white rounded-xl shadow-md flex flex-col justify-between">
          <p className="text-xl font-semibold leading-relaxed text-gray-900">
            “A thoughtful interface is like a good conversation—welcoming, intuitive, and unforgettable.”
          </p>
          <div className="flex items-center mt-6 gap-4">
            <Image
              src="/images/profile-picture-kate.jpg" // replace this with your actual image path
              alt="Kate Pearzel headshot"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div>
              <p className="font-semibold text-sm text-gray-800">Kate Pearzel</p>
              <p className="text-sm text-gray-500">Designer & Developer</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { title: '2+', subtitle: 'Years Experience' },
            { title: '10+', subtitle: 'Projects Completed' },
            { title: '99%', subtitle: 'Dedication' },
            { title: '100%', subtitle: 'Client Satisfaction' }
          ].map((stat, i) => (
            <div key={i} className="p-6 bg-white rounded-xl shadow-md text-center">
              <h2 className="text-3xl font-bold text-gray-900">{stat.title}</h2>
              <p className="text-sm text-gray-500">{stat.subtitle}</p>
            </div>
          ))}
        </div>

        {/* Crafting Digital Experiences */}
        <div className="md:col-span-2 p-6 bg-white rounded-xl shadow-md text-center">
          <h2 className="text-xl font-bold text-gray-900 flex justify-center items-center gap-2">
            <span>💻</span> Crafting Digital Experiences
          </h2>
          <p className="mt-2 text-gray-600">
            I build custom websites—from landing pages to full builds—that reflect your brand and drive results.
            Design-only or dev-only options available too.
          </p>
        </div>

        {/* Background & Why Work With Me */}
        <div className="p-6 bg-white rounded-xl shadow-md text-center">
          <h3 className="text-lg font-bold text-gray-900 flex justify-center items-center gap-2">
            <span>📖</span> My Background
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            I have 2 years of experience and a Computer Science degree from Saint Louis University,
            building fast, modern sites with React, Next.js, and Tailwind.
          </p>
        </div>

        <div className="p-6 bg-white rounded-xl shadow-md text-center">
          <h3 className="text-lg font-bold text-gray-900 flex justify-center items-center gap-2">
            <span>🔒</span> Why Work With Me
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            I value clean design, smooth communication, and results you’ll be proud of.
            You’ll get personal support and flexible revisions along the way.
          </p>
        </div>

        {/* Beyond the Code */}
        <div className="md:col-span-2 p-6 bg-white rounded-xl shadow-md text-center">
          <h3 className="text-lg font-bold text-gray-900 flex justify-center items-center gap-2">
            <span>🎮</span> Beyond the Code
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            Outside of work, I game, travel, and take photos—creative hobbies that keep my ideas fresh.
          </p>
        </div>
      </div>
    </section>
  )
}
