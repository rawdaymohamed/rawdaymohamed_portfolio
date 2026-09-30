"use client";

import Image from "next/image";
import { assets } from "../../assets/assets";
import { useMountedTheme } from "@/hooks/useMountedTheme";
import Link from "next/link";

const Footer = () => {
  const { isDarkMode } = useMountedTheme();
  return (
    <div className="w-10/12 mx-auto">
      <hr />
      <div className="my-5 flex w-full items-center justify-between">
        <Link href="#top">
          <Image
            src={isDarkMode ? assets.logo_dark : assets.logo}
            alt="Rawda Logo"
            className="w-32"
          />
        </Link>

        <small className="font-outfit text-right">
          &copy;{new Date().getFullYear()} Rawda Yasser. All rights reserved.
        </small>
      </div>
    </div>
  );
};

export default Footer;
