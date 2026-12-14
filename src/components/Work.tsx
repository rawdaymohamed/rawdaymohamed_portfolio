"use client";
import Image from "next/image";
import { assets, workData } from "../../assets/assets";
import { useMountedTheme } from "@/hooks/useMountedTheme";
import { motion } from "motion/react";
import {
  buttonHover,
  buttonTap,
  fadeUp,
  revealViewport,
  staggerContainer,
} from "@/lib/animations";

const Work = () => {
  const { isDarkMode } = useMountedTheme();
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      id="work"
      className="py-10 w-full px-[12%] scroll-mt-20 flex flex-col justify-center"
    >
      <div className="flex flex-col gap-4 md:gap-5">
        <motion.h4
          variants={fadeUp}
          className="text-center text-lg md:text-2xl font-ovo"
        >
          My Portfolio
        </motion.h4>
        <motion.h2
          variants={fadeUp}
          className="text-3xl lg:text-5xl text-center mb-6"
        >
          Latest Work
        </motion.h2>
        <motion.ul
          variants={staggerContainer}
          className="my-4 grid grid-cols-(--my-grid-cols) justify-center gap-3 md:gap-6"
        >
          {workData.map(({ id, title, bgImage, description, href }) => (
            <motion.a
              key={id}
              href={href || "#"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} (opens in a new tab)`}
              variants={fadeUp}
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              className="group cursor-pointer font-outfit flex flex-col items-center justify-center gap-3 aspect-square rounded-lg relative overflow-hidden"
            >
              <motion.div
                variants={{
                  hover: { scale: 1.08 },
                }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${bgImage})` }}
              />
              <motion.div
                variants={{
                  hover: { opacity: 1 },
                }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-black/0 opacity-0 group-hover:bg-black/15"
              />
              <div className="rounded-lg">
                <motion.div
                  variants={{
                    hover: { y: -8 },
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="w-10/12 absolute bottom-5 left-1/2 -translate-x-1/2 flex justify-between items-center bg-white px-6 py-5 rounded-lg"
                >
                  <div>
                    <h3 className="font-semibold text-gray-700">{title}</h3>
                    <p className="text-sm text-gray-500">{description}</p>
                  </div>
                  <motion.div
                    variants={{
                      hover: {
                        rotate: -10,
                        scale: 1.08,
                        backgroundColor: "#bef264",
                      },
                    }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="border border-black rounded-full w-9 aspect-square flex justify-center items-center shadow-[2px_2px_black]"
                  >
                    <Image
                      src={assets.send_icon}
                      alt="portfolio icon"
                      className="w-5"
                    />
                  </motion.div>
                </motion.div>
              </div>
            </motion.a>
          ))}
        </motion.ul>
        <motion.a
          variants={fadeUp}
          whileHover={buttonHover}
          whileTap={buttonTap}
          href="https://github.com/rawdaymohamed"
          target="_blank"
          rel="noopener noreferrer"
          type="submit"
          className="group flex gap-2 items-center cursor-pointer bg-black/80 hover:bg-black border dark:border-white/20 dark:bg-transparent px-8 py-4 w-fit mx-auto rounded-full mt-5 transition-colors duration-500 dark:hover:bg-dark-hover"
        >
          <span className="text-white dark:text-white text-lg">View more</span>

          <motion.span
            variants={{
              hover: { x: 4 },
            }}
            transition={{ duration: 0.2 }}
            className="flex"
          >
            <Image
              src={isDarkMode ? assets.right_arrow : assets.right_arrow_white}
              alt="arrow"
              className="w-4"
            />
          </motion.span>
        </motion.a>
      </div>
    </motion.div>
  );
};

export default Work;
