"use client";
import { assets } from "../../assets/assets";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import ContactButton from "./ContactButton";
import ResumeButton from "./ResumeButton";
import {
  fadeIn,
  fadeUp,
  revealViewport,
  scaleIn,
  staggerContainer,
} from "@/lib/animations";

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      className="w-11/12 my-10 max-w-3xl flex flex-col gap-5 items-center justify-center text-center mx-auto h-screen"
    >
      <motion.div
        variants={shouldReduceMotion ? fadeIn : scaleIn}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.04, rotate: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 14 }}
      >
        <Image
          src={assets.profile_img}
          alt="Rawda Yasser"
          className="w-40 rounded-full"
        />
      </motion.div>
      <motion.h3 variants={fadeUp} className="font-ovo text-xl md:text-2xl">
        Hi! I’m Rawda Yasser 👋🏻
      </motion.h3>
      <motion.h1
        variants={fadeUp}
        className="text-3xl sm:text-6xl lg:text-[50px] font-ovo md:leading-16"
      >
        Grow Your Business with Reliable Web Applications
      </motion.h1>
      <motion.p
        variants={fadeIn}
        className="text-md  max-w-xl mx-auto font-ovo md:leading-8"
      >
        I am a Freelance MERN Stack and NextJS Developer from Cairo, Egypt with
        2 years of experience working with international clients.
      </motion.p>
      <motion.div
        variants={fadeUp}
        className="flex flex-col sm:flex-row items-center gap-5"
      >
        <ContactButton />
        <ResumeButton />
      </motion.div>
    </motion.div>
  );
};

export default Hero;
