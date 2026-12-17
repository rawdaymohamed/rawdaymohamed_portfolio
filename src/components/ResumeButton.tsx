"use client";
import Image from "next/image";
import { assets } from "../../assets/assets";
import { motion } from "motion/react";
import { buttonHover, buttonTap } from "@/lib/animations";

const ResumeButton = () => {
  return (
    <motion.a
      whileHover={buttonHover}
      whileTap={buttonTap}
      href="/Rawda_Yasser_Full_Stack_Developer_Resume.pdf"
      download
      className="group flex items-center gap-4 border dark:bg-white border-gray-800 px-7 py-3 rounded-full"
    >
      <span className="font-outfit text-gray-800">my resume</span>
      <span
        aria-hidden="true"
        className="flex transition-transform duration-200 group-hover:translate-y-0.5"
      >
        <Image src={assets.download_icon} alt="arrow" className="w-4" />
      </span>
    </motion.a>
  );
};

export default ResumeButton;
