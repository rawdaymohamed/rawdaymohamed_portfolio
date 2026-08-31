"use client";
import Image from "next/image";
import Link from "next/link";
import { assets } from "../../assets/assets";
import { useTheme } from "next-themes";
import { motion } from "motion/react";
const ResumeButton = () => {
  return (
    <motion.a
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.2 }}
      href="/sample-resume.pdf"
      download
      className="flex items-center gap-4 border dark:bg-white border-gray-800 px-7 py-3 rounded-full"
    >
      <span className="font-outfit text-gray-800">my resume</span>
      <Image src={assets.download_icon} alt="arrow" className="w-4" />
    </motion.a>
  );
};

export default ResumeButton;
