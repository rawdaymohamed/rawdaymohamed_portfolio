"use client";
import { assets, infoList, toolsData } from "../../assets/assets";
import Image from "next/image";
import { useMountedTheme } from "@/hooks/useMountedTheme";
import { motion } from "motion/react";
const About = () => {
  const { isDarkMode } = useMountedTheme();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="about"
      className=" w-full px-[12%] py-10 scroll-mt-20"
    >
      <div className="flex flex-col gap-4 md:gap-5">
        <motion.h4
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-lg md:text-2xl font-ovo"
        >
          Introduction
        </motion.h4>
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-3xl lg:text-5xl text-center mb-6"
        >
          About me
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col xl:flex-row items-center gap-5 xl:gap-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <Image
              className="w-64 sm:w-80 md:w-100 xl:w-80 rounded-3xl"
              src={assets.user_image}
              alt="Rawda Yasser"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex-1"
          >
            <p className="font-light max-w-3xl mb-10 font-ovo text-md sm:text-lg md:text-xl text-center md:text-left md:leading-10">
              I am an experienced MERN Stack Developer with a two years of
              professional expertise in the field. Throughout my career, I have
              had the privilege of collaborating with prestigious organizations,
              contributing to their success and growth.
            </p>
            <motion.ul
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-wrap gap-8 mb-4 font-outfit"
            >
              {infoList.map(({ title, icon, iconDark, description }) => (
                <motion.li
                  whileHover={{ scale: 1.05 }}
                  key={title}
                  className="cursor-pointer px-5 py-8 flex flex-col gap-2 items-start justify-center border border-gray-300 rounded-lg w-full  md:w-[200px] hover:bg-light-hover dark:hover:bg-dark-hover dark:hover:shadow-white hover:-translate-y-1 hover:shadow-black transition-all duration-700"
                >
                  <Image
                    src={isDarkMode ? iconDark : icon}
                    alt={title}
                    className="w-6 my-1"
                  />
                  <h3 className="font-semibold text-xl">{title}</h3>
                  <p className="text-sm text-gray-500 dark:text-white/80">
                    {description}
                  </p>
                </motion.li>
              ))}
            </motion.ul>
            <div className="flex flex-col gap-4 my-9">
              <motion.h4
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="text-gray-500 text-lg dark:text-white"
              >
                Tools I use
              </motion.h4>
              <motion.ul
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="flex flex-wrap justify-center md:justify-start gap-3 items-center"
              >
                {toolsData.map(({ id, icon }) => (
                  <motion.li
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    key={id}
                    className="cursor-pointer border border-[0.5px] border-gray-300 p-3 rounded-lg  transition-all  aspect-square"
                  >
                    <Image src={icon} alt="icon" className="w-8 sm:w-10" />
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;
