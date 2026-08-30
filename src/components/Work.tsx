import Image from "next/image";
import { assets, workData } from "../../assets/assets";
import Link from "next/link";

const Work = () => {
  return (
    <div id="work" className="w-full px-[12%] py-10 scroll-mt-20 ">
      <div className="flex flex-col gap-4 md:gap-5">
        <h4 className="text-center text-lg md:text-2xl font-ovo">
          My Portfolio
        </h4>
        <h2 className="text-3xl lg:text-5xl text-center mb-6">Latest Work</h2>
        <ul className="my-4 grid grid-cols-(--my-grid-cols) justify-center gap-3 md:gap-6">
          {workData.map(({ id, title, bgImage, description }) => (
            <li
              key={id}
              className="group cursor-pointer font-outfit flex flex-col items-center justify-center gap-3 aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative"
              style={{ backgroundImage: `url(${bgImage})` }}
            >
              <div className="rounded-lg">
                <div className="w-10/12 absolute bottom-5 left-1/2 -translate-x-1/2 flex justify-between items-center bg-white px-3 py-5 rounded-lg duration-500 group-hover:bottom-7">
                  <div>
                    <h3 className="font-semibold">{title}</h3>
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
            </li>
          ))}
        </ul>

        <Link
          href=""
          className="my-4 mx-auto w-fit hover:bg-light-hover transition duration-500 text-gray-500 border border-[0.5px] border-gray-400 flex gap-3 items-center justify-center px-8 py-3 rounded-full"
        >
          <span>Show more</span>
          <Image
            src={assets.right_arrow_bold}
            alt="arrow icon"
            className="w-4"
          />
        </Link>
      </div>
    </div>
  );
};

export default Work;
