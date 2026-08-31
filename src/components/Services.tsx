"use client";
import Image from "next/image";
import { serviceData } from "../../assets/assets";
import { motion } from "motion/react";
const Services = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      id="services"
      className="py-20 w-full px-[12%] scroll-mt-20 flex flex-col justify-center"
    >
      <div className="flex flex-col gap-4 md:gap-5">
        <motion.h4
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="text-center text-lg md:text-2xl font-ovo"
        >
          What I offer
        </motion.h4>
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="text-3xl lg:text-5xl text-center mb-6"
        >
          My Services
        </motion.h2>
        <motion.ul
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="my-4  grid grid-cols-(--my-grid-cols) justify-center gap-3 md:gap-6"
        >
          {serviceData.map(({ id, title, description, icon }) => (
            <motion.li
              key={id}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="cursor-pointer border border-[0.5px] border-gray-300 rounded-md px-8 py-12 flex flex-col gap-3 md:gap-5  hover:bg-light-hover dark:hover:bg-dark-hover hover:shadow-black hover:-translate-y-1 dark:hover:shadow-white  transition-all duration-700"
            >
              <Image src={icon} alt={title} className="w-8 md:w-10" />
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
