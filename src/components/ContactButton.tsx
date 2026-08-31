"use client";
import Image from "next/image";
import Link from "next/link";
import { assets } from "../../assets/assets";
import { useMountedTheme } from "@/hooks/useMountedTheme";
import { motion } from "motion/react";
const ContactButton = () => {
  const { isDarkMode } = useMountedTheme();
  return (
    <motion.a
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1 }}
      href="#contact"
      className="flex items-center gap-4 bg-black text-white dark:bg-transparent dark:text-white px-7 py-3 rounded-full border dark:border-white  "
    >
      <span className="font-outfit">connect with me</span>
      <Image
        src={isDarkMode ? assets.right_arrow_bold : assets.right_arrow_white}
        className="w-4"
        alt="arrow icon"
      />
    </motion.a>
  );
};

export default ContactButton;
