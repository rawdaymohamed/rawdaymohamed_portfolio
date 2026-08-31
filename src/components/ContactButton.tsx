"use client";
import Image from "next/image";
import { assets } from "../../assets/assets";
import { useMountedTheme } from "@/hooks/useMountedTheme";
import { motion } from "motion/react";
import { buttonHover, buttonTap } from "@/lib/animations";

const ContactButton = () => {
  const { isDarkMode } = useMountedTheme();
  return (
    <motion.a
      whileHover={buttonHover}
      whileTap={buttonTap}
      href="#contact"
      className="group flex items-center gap-4 bg-black text-white dark:bg-transparent dark:text-white px-7 py-3 rounded-full border dark:border-white"
    >
      <span className="font-outfit">connect with me</span>
      <span
        aria-hidden="true"
        className="flex transition-transform duration-200 group-hover:translate-x-1"
      >
        <Image
          src={isDarkMode ? assets.right_arrow_bold : assets.right_arrow_white}
          className="w-4"
          alt="arrow icon"
        />
      </span>
    </motion.a>
  );
};

export default ContactButton;
