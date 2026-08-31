"use client";
import Image from "next/image";
import { assets } from "../../assets/assets";
import { useMountedTheme } from "@/hooks/useMountedTheme";
import { motion } from "motion/react";
import {
  buttonHover,
  buttonTap,
  fadeUp,
  revealViewport,
  staggerContainer,
} from "@/lib/animations";

const Contact = () => {
  const { isDarkMode } = useMountedTheme();
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      id="contact"
      className=" w-full flex items-center max-w-2xl mx-auto scroll-mt-20 px-4 py-2"
    >
      <div>
        <div className="flex flex-col gap-4 md:gap-5">
          <motion.h4
            variants={fadeUp}
            className="text-center text-lg md:text-2xl font-ovo"
          >
            Connect with me
          </motion.h4>
          <motion.h2
            variants={fadeUp}
            className="text-3xl lg:text-5xl text-center mb-6"
          >
            Get in touch
          </motion.h2>
        </div>
        <motion.p
          variants={fadeUp}
          className="text-gray-600 dark:text-gray-200 text-center text-xl"
        >
          I&apos;d love to hear from you! If you have any questions, comments or
          feedback, please react out to me.
        </motion.p>
        <motion.form
          variants={staggerContainer}
          onSubmit={(e) => e.preventDefault()}
          className="my-16 flex flex-col gap-5 font-outfit"
        >
          <motion.div
            variants={fadeUp}
            className="w-full flex flex-col sm:flex-row sm:items-center gap-5"
          >
            <input
              type="text"
              placeholder="Enter your name"
              className="flex-1 px-5 py-4 border border-[0.5px] border-gray-400 rounded-lg outline-none transition-shadow duration-300 focus:shadow-black dark:focus:shadow-white"
            />
            <input
              type="email"
              className="flex-1 px-5 py-4 border border-[0.5px] border-gray-400 rounded-lg outline-none transition-shadow duration-300 focus:shadow-black dark:focus:shadow-white"
              placeholder="Enter your email"
            />
          </motion.div>
          <motion.textarea
            variants={fadeUp}
            rows={6}
            placeholder="Enter your message"
            className=" px-6 py-4 border border-[0.5px] border-gray-400 rounded-lg resize-none outline-none transition-shadow duration-300 focus:shadow-black dark:focus:shadow-white"
          ></motion.textarea>
          <motion.button
            variants={fadeUp}
            whileHover={buttonHover}
            whileTap={buttonTap}
            type="submit"
            className="group flex gap-2 items-center cursor-pointer bg-black/80 hover:bg-black border dark:border-white/20 dark:bg-transparent px-8 py-4 w-fit mx-auto rounded-full mt-5 transition-colors duration-500 dark:hover:bg-dark-hover"
          >
            <span className="text-white dark:text-white text-lg">Submit</span>
            <motion.span
              variants={{
                hover: { x: 4 },
              }}
              transition={{ duration: 0.2 }}
              className="flex"
            >
              <Image
                src={isDarkMode ? assets.right_arrow : assets.right_arrow_white}
                alt="arrow icon"
                className="w-4"
              />
            </motion.span>
          </motion.button>
          {/* <p className="mt-4 text-gray-600">sending...</p> */}
        </motion.form>
      </div>
    </motion.div>
  );
};

export default Contact;
