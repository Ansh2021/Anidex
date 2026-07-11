import React from "react";
import { FaYoutube, FaGithub, FaInstagram, FaEnvelope } from "react-icons/fa";
import Link from "next/link";

const page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="space-y-3 max-w-3xl">
        <Link
          href="https://www.youtube.com/channel/UCepLzO4_-PHNAoYOFZLa48w"
          target="_blank"
          className="hover:text-white transition-colors"
        >
          <FaYoutube /> Bullfrog's Youtube
        </Link>
        <Link
          href="https://github.com/TheBullfrogEngineer"
          target="_blank"
          className="  hover:text-white transition-colors"
        >
          <FaGithub /> Bullfrog's Github
        </Link>
        <Link
          href="https://github.com/Ansh2021"
          target="_blank"
          className="  hover:text-white transition-colors"
        >
          <FaGithub /> Ansh's Github
        </Link>
        <Link
          href="https://www.instagram.com/bullfrog_engineering"
          target="_blank"
          className="  hover:text-white transition-colors"
        >
          <FaInstagram /> Bullfrog's Instagram
        </Link>
        <Link
          href="mailto:thebullfrog2709@gmaiil.com"
          target="_blank"
          className="hover:text-white transition-colors"
        >
          <FaEnvelope /> thebullfrog2709@gmail.com
        </Link>
        <Link
          href="mailto:anshraghapur@gmaiil.com"
          target="_blank"
          className="  hover:text-white transition-colors"
        >
          <FaEnvelope /> anshraghapur@gmail.com
        </Link>
      </div>
    </div>
  );
};

export default page;
