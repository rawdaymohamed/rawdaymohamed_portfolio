import { assets, infoList, toolsData } from "../../assets/assets";
import Image from "next/image";

const About = () => {
  return (
    <div
      id="about"
      className="h-screen w-full px-[12%] py-10 scroll-mt-20 mb-5"
    >
      <div className="flex flex-col gap-4 md:gap-5">
        <h4 className="text-center text-lg md:text-2xl font-ovo">
          Introduction
        </h4>
        <h2 className="text-3xl lg:text-5xl text-center mb-6">About me</h2>
        <div className="flex flex-col xl:flex-row items-center gap-5 xl:gap-20">
          <Image
            className="w-64 sm:w-80 md:w-100 xl:w-80 rounded-3xl"
            src={assets.user_image}
            alt="Rawda Yasser"
          />
          <div className="flex-1">
            <p className="text-gray-700 font-light max-w-3xl mb-10 font-ovo text-md sm:text-lg md:text-xl text-center md:text-left md:leading-10">
              I am an experienced MERN Stack Developer with a two years of
              professional expertise in the field. Throughout my career, I have
              had the privilege of collaborating with prestigious organizations,
              contributing to their success and growth.
            </p>
            <ul className="flex flex-wrap gap-8 mb-4 font-outfit">
              {infoList.map(({ title, icon, description }) => (
                <li
                  key={title}
                  className="cursor-pointer px-5 py-8 flex flex-col gap-2 items-start justify-center border border-gray-300 rounded-lg w-full  md:w-[200px] hover:bg-light-hover hover:-translate-y-1 hover:shadow-black transition-all duration-700"
                >
                  <Image src={icon} alt={title} className="w-6 my-1" />
                  <h3 className="font-semibold text-xl">{title}</h3>
                  <p className="text-sm text-gray-500">{description}</p>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-4 my-9">
              <h4 className="text-gray-500 text-lg">Tools I use</h4>
              <ul className="flex flex-wrap justify-center md:justify-start gap-3 items-center">
                {toolsData.map(({ id, icon }) => (
                  <li
                    key={id}
                    className="cursor-pointer border border-[0.5px] border-gray-300 p-3 rounded-lg hover:bg-light-hover hover:-translate-y-1  transition-all duration-700 aspect-square"
                  >
                    <Image src={icon} alt="" className="w-8 sm:w-10" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
