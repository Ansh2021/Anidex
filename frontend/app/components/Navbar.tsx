import Link from "next/link";
import { ThemeToggle } from "../theme-toggle";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full flex items-center justify-around py-5 px-24 border-b border-gray-700 bg-black">
      <ul className="flex gap-10 text-lg">
        <ThemeToggle />

        <Link
          href="/"
          className="text-gray-300  hover:text-white transition-colors"
        >
          About
        </Link>

        <Link
          href="/List"
          className="text-gray-300  hover:text-white transition-colors"
        >
          Species List
        </Link>

        <Link
          href="/Identifier"
          className="text-gray-300  hover:text-white transition-colors"
        >
          Identify
        </Link>

        <Link
          href="/News"
          className="text-gray-300  hover:text-white transition-colors"
        >
          News
        </Link>

        <Link
          href="/Socials"
          className="text-gray-300 hover:text-white transition-colors"
        >
          Connect
        </Link>
      </ul>
    </nav>
  );
};

export default Navbar;
