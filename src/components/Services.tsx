import Image from "next/image";
import { serviceData } from "../../assets/assets";
const Services = () => {
  return (
    <div id="services" className="w-full px-[12%] py-10 scroll-mt-20 ">
      <div className="flex flex-col gap-4 md:gap-5">
        <h4 className="text-center text-lg md:text-2xl font-ovo">
          What I offer
        </h4>
        <h2 className="text-3xl lg:text-5xl text-center mb-6">My Services</h2>
        <ul className="my-4  grid grid-cols-(--my-grid-cols) justify-center gap-3 md:gap-6">
          {serviceData.map(({ id, title, description, icon }) => (
            <li
              key={id}
              className="cursor-pointer border border-[0.5px] border-gray-300 rounded-md px-8 py-12 flex flex-col gap-3 md:gap-5  hover:bg-light-hover hover:shadow-black hover:-translate-y-1  transition-all duration-700"
            >
              <Image src={icon} alt={title} className="w-8 md:w-10" />
              <h3 className="font-outfit font-semibold text-md md:text-lg">
                {title}
              </h3>
              <p className="font-light text-md text-gray-500">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Services;
