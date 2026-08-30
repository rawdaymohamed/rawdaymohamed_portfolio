"use client";
import Image from "next/image";
import Link from "next/link";
import { assets } from "../../assets/assets";
import { useEffect, useState } from "react";
const Navbar = () => {
  const [mobileMenuOpen, setMobilMenuOpen] = useState(false);
  const [isScolling, setIsScrolling] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (scrollY > 50) {
        setIsScrolling(true);
      } else {
        setIsScrolling(false);
      }
    });
  }, []);
  return (
    <>
      {/* <div className="fixed inset-0 -z-10 translate-y-[-80%] ">
        <Image
          src={assets.header_bg_color}
          alt="header backgroud"
          className="w-full"
        />
      </div> */}
      <nav
        className={`fixed w-full flex items-center justify-between gap-3 px-5 lg:px-8 xl:px-40 py-4 z-50 ${isScolling && "bg-white/50 backdrop-blur-lg shadow-sm"}`}
      >
        <Link href="#top">
          <Image src={assets.logo} className="cursor-pointer w-28" alt="logo" />
        </Link>
        <ul
          className={`hidden lg:flex items-center gap-6 lg:gap-8 px-12 py-4 rounded-full ${isScolling || "bg-white/50 shadow-sm"}`}
        >
          <li>
            <Link href="#top" className="font-ovo">
              Home
            </Link>
          </li>
          <li>
            <Link href="#about" className="font-ovo">
              About me
            </Link>
          </li>
          <li>
            <Link href="#services" className="font-ovo">
              Services
            </Link>
          </li>
          <li>
            <Link href="#work" className="font-ovo">
              My Work
            </Link>
          </li>
          <li>
            <Link href="#contact" className="font-ovo">
              Contact me
            </Link>
          </li>
        </ul>
        <div className="flex items-center gap-8">
          <button>
            <Image
              src={assets.moon_icon}
              alt="dark light mode"
              className="w-6"
            />
          </button>
          <Link
            href="#contact"
            className="font-ovo hidden md:flex gap-3 items-center px-10 py-2.5 border border-gray-500 rounded-full "
          >
            <span>Contact</span>
            <Image src={assets.arrow_icon} className="w-3" alt="contact" />
          </Link>
          <button
            className="block lg:hidden"
            onClick={() => setMobilMenuOpen(true)}
          >
            <Image src={assets.menu_black} alt="Mobile Menu" className="w-6" />
          </button>
        </div>
        {/* Mobile Menu */}

        <ul
          className={`flex flex-col gap-4 py-20 px-10 lg:hidden fixed top-0 bottom-0 right-0 w-64 bg-rose-50 h-screen z-50 transition-transform duration-500 ease-in-out ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <button
            className="absolute right-6 top-6"
            onClick={() => setMobilMenuOpen(false)}
          >
            <Image src={assets.close_black} alt="close icon" className="w-5" />
          </button>
          <li>
            <Link
              href="#top"
              className="font-ovo"
              onClick={() => setMobilMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="#about"
              className="font-ovo"
              onClick={() => setMobilMenuOpen(false)}
            >
              About me
            </Link>
          </li>
          <li>
            <Link
              href="#services"
              className="font-ovo"
              onClick={() => setMobilMenuOpen(false)}
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              href="#work"
              className="font-ovo"
              onClick={() => setMobilMenuOpen(false)}
            >
              My Work
            </Link>
          </li>
          <li>
            <Link
              href="#contact"
              className="font-ovo"
              onClick={() => setMobilMenuOpen(false)}
            >
              Contact me
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
