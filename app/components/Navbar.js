'use client'
import Image from "next/image"
import { useEffect, useState } from "react"

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }
  }, []);

  return (
    <nav className="navbar-style self-stretch p-4 section-border-style flex items-center overflow-hidden">
      <div className="flex items-center gap-0">
        <Image
          className="rounded-[100%]"
          src="/images/profile-picture-kate.jpg"
          alt="Profile picture"
          width={48}
          height={48}
        />
        <div className="flex pl-3">
          <h5 className="section-desc whitespace-nowrap">© Create with Kate</h5>
        </div>
      </div>

      <ul className="w-full flex justify-end items-center gap-1">
        <li><a href="#" className="link-style text-link">about</a></li>
        <li><a href="#" className="link-style text-link">experience</a></li>
        <li><a href="#" className="link-style text-link">work</a></li>
        <li><a href="#" className="contact-btn-style contact-btn">contact</a></li>
        <button onClick={() => setDarkMode(!darkMode)} className="w-[34px] h-[34px] bg-[#6d7a82]/10 rounded flex flex-col justify-center items-center gap-2.5">
          <Image
            src="/images/dark-mode.svg"
            alt="Dark mode icon"
            width={20}
            height={20}
          />
        </button>
        <button className="w-[34px] h-[34px] bg-[#6d7a82]/10 rounded flex flex-col justify-center items-center gap-2.5">
          <Image
            src="/images/menu.svg"
            alt="Dark mode icon"
            width={20}
            height={20}
          />
        </button>
      </ul>
    </nav>
  )
}
