import Link from "next/link";
import { background, text } from "./styles/colors";

export default function NotFound() {
  return (
    <main
      className={`flex flex-col items-center justify-center min-h-screen w-full text-${text.lightMode} dark:text-${text.darkMode} bg-${background.lightMode} dark:bg-${background.darkMode}`}
    >
      <h2 className="text-2xl font-bold">Page Not Found</h2>
      <p className="text-gray-600">Could not find the requested resource.</p>
      <Link href="/" className="text-blue-500 underline mt-4">
        Return Home
      </Link>
    </main>
  );
}
