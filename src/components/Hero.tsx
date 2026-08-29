import { assets } from "../../assets/assets";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="text-gray-900 w-11/12 max-w-3xl flex flex-col gap-5 items-center justify-center text-center mx-auto h-screen">
      <div>
        <Image
          src={assets.profile_img}
          alt="Rawda Yasser"
          className="w-40 rounded-full"
        />
      </div>
      <h3 className="font-ovo text-xl md:text-2xl">Hi! I’m Rawda Yasser 👋🏻</h3>
      <h1 className="text-3xl sm:text-6xl lg:text-[50px] font-ovo md:leading-16">
        Grow Your Business with Reliable Web Applications
      </h1>
      <p className="text-md text-gray-800 max-w-xl mx-auto font-ovo md:leading-8">
        I am a Freelance MERN Stack and NextJS Developer from Cairo, Egypt with
        2 years of experience working with international clients.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-5">
        <Link
          href="#contact"
          className="flex items-center gap-4 bg-black text-white px-7 py-3 rounded-full"
        >
          <span className="font-outfit">connect with me</span>
          <Image src={assets.right_arrow_white} alt="arrow" className="w-4" />
        </Link>
        <Link
          href="/sample-resume.pdf"
          download
          className="flex items-center gap-4 text-gray-800 border border-gray-800 px-7 py-3 rounded-full"
        >
          <span className="font-outfit">my resume</span>
          <Image src={assets.download_icon} alt="arrow" className="w-4" />
        </Link>
      </div>
    </div>
  );
};

export default Hero;
