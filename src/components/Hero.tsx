"use client";
import { assets } from "../../assets/assets";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import ContactButton from "./ContactButton";
import ResumeButton from "./ResumeButton";

const Hero = () => {
  return (
    <div className="w-11/12 my-10 max-w-3xl flex flex-col gap-5 items-center justify-center text-center mx-auto h-screen">
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      >
        <Image
          src={assets.profile_img}
          alt="Rawda Yasser"
          className="w-40 rounded-full"
        />
      </motion.div>
      <motion.h3
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="font-ovo text-xl md:text-2xl"
      >
        Hi! I’m Rawda Yasser 👋🏻
      </motion.h3>
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-3xl sm:text-6xl lg:text-[50px] font-ovo md:leading-16"
      >
        Grow Your Business with Reliable Web Applications
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="text-md  max-w-xl mx-auto font-ovo md:leading-8"
      >
        I am a Freelance MERN Stack and NextJS Developer from Cairo, Egypt with
        2 years of experience working with international clients.
      </motion.p>
      <div className="flex flex-col sm:flex-row items-center gap-5">
        <ContactButton />
        <ResumeButton />
      </div>
    </div>
  );
};

export default Hero;
