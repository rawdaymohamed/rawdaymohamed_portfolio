"use client";
import Image from "next/image";
import { serviceData } from "../../assets/assets";
import { motion } from "motion/react";
import {
  cardHover,
  cardTap,
  fadeUp,
  revealViewport,
  staggerContainer,
} from "@/lib/animations";

const Services = () => {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      id="services"
      className="py-20 w-full px-[12%] scroll-mt-20 flex flex-col justify-center"
    >
      <div className="flex flex-col gap-4 md:gap-5">
        <motion.h4
          variants={fadeUp}
          className="text-center text-lg md:text-2xl font-ovo"
        >
          What I offer
        </motion.h4>
        <motion.h2
          variants={fadeUp}
          className="text-3xl lg:text-5xl text-center mb-6"
        >
          My Services
        </motion.h2>
        <motion.ul
          variants={staggerContainer}
          className="my-4  grid grid-cols-(--my-grid-cols) justify-center gap-3 md:gap-6"
        >
          {serviceData.map(({ id, title, description, icon: Icon }) => (
            <motion.li
              key={id}
              variants={fadeUp}
              whileHover={cardHover}
              whileTap={cardTap}
              className="cursor-pointer border border-[0.5px] border-gray-300 rounded-md px-8 py-12 flex flex-col gap-3 md:gap-5  hover:bg-light-hover dark:hover:bg-dark-hover hover:shadow-black dark:hover:shadow-white transition-colors duration-500"
            >
              <div className="w-10 h-10 rounded-lg bg-pink-500 flex items-center justify-center">
                <Icon className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <h3 className="font-outfit font-semibold text-md md:text-lg">
                {title}
              </h3>
              <p className="font-light text-md text-gray-500 dark:text-white">
                {description}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.div>
  );
};

export default Services;
