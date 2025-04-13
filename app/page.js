import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MeetMe from "./components/MeetMe";
import AboutMe from "./components/AboutMe";

export default function Home() {
  return (
    <main className="max-w-[1440px] self-stretch px-16 flex flex-col justify-start items-center overflow-hidden">
      <Navbar/>
      <Hero/>
      <MeetMe/>
      <AboutMe/>
    </main>
  );
}
