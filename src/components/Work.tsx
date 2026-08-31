"use client";
import Image from "next/image";
import { assets, workData } from "../../assets/assets";
import { useMountedTheme } from "@/hooks/useMountedTheme";
import { motion } from "motion/react";
const Work = () => {
  const { isDarkMode } = useMountedTheme();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      id="work"
      className="py-10 w-full px-[12%] scroll-mt-20 flex flex-col justify-center"
    >
      <div className="flex flex-col gap-4 md:gap-5">
        <motion.h4
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-lg md:text-2xl font-ovo"
        >
          My Portfolio
        </motion.h4>
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-3xl lg:text-5xl text-center mb-6"
        >
          Latest Work
        </motion.h2>
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="my-4 grid grid-cols-(--my-grid-cols) justify-center gap-3 md:gap-6"
        >
          {workData.map(({ id, title, bgImage, description }) => (
            <motion.li
              key={id}
              className="group cursor-pointer font-outfit flex flex-col items-center justify-center gap-3 aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative"
              style={{ backgroundImage: `url(${bgImage})` }}
            >
              <div className="rounded-lg">
                <div className="w-10/12 absolute bottom-5 left-1/2 -translate-x-1/2 flex justify-between items-center bg-white px-6 py-5 rounded-lg duration-500 group-hover:bottom-7">
                  <div>
                    <h3 className="font-semibold text-gray-700">{title}</h3>
                    <p className="text-sm text-gray-500">{description}</p>
                  </div>
                  <div className="border border-black rounded-full w-9 aspect-square flex justify-center items-center shadow-[2px_2px_black] group-hover:bg-lime-300 transition duration-700">
                    <Image
                      src={assets.send_icon}
                      alt="portfolio icon"
                      className="w-5"
                    />
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
        <motion.a
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          href=""
          type="submit"
          className="flex gap-2 items-center cursor-pointer bg-black/80 hover:bg-black border dark:border-white/20 dark:bg-transparent px-8 py-4 w-fit mx-auto rounded-full hover:-translate-y-1 mt-5 transition duration-500 dark:hover:bg-dark-hover"
        >
          <span className="text-white dark:text-white text-lg">View more</span>

          <Image
            src={isDarkMode ? assets.right_arrow : assets.right_arrow_white}
            alt="arrow"
            className="w-4"
          />
        </motion.a>
      </div>
    </motion.div>
  );
};

export default Work;
