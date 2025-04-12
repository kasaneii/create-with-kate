'use client'

import { useEffect, useState } from 'react'
import Image from "next/image";

const sizeClasses = {
  md: "pl-8 pr-4 pt-4 pb-4 btn-cta",
  lg: "px-6 py-3 text-base",
};

const variantClasses = {
  primary: "cta-md-primary",
  secondary: "cta-md-secondary",
};

export default function Button({ label, size, variant }) {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.body.classList.contains('dark'))
    })
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })
    setIsDark(document.body.classList.contains('dark')) // initial check
    return () => observer.disconnect()
  }, [])

  return (
    <button
      className={`flex gap-4 justify-center items-center ${sizeClasses[size]} ${variantClasses[variant]}`}
    >
      <p>{label}</p>
      <div className="cta-arrow-bg p-2 rounded flex flex-col justify-center items-center gap-2.5">
        <Image
          src={isDark ? '/images/cta-arrow-light.svg' : '/images/cta-arrow.svg'}
          alt="Arrow icon pointing down, indicating call to action"
          width={20}
          height={20}
        />
      </div>
    </button>
  )
}
