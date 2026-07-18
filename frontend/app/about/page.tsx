"use client";

import { ListPage } from "../components/Link-Buttons";
import { NewsPage } from "../components/Link-Buttons";
import { IdentifierPage } from "../components/Link-Buttons";
import { SocialsPage } from "../components/Link-Buttons";
import { background, text } from "../styles/colors";
import { Separator } from "@/components/ui/separator";
export default function About() {
  return (
    // <div
    //   className={`min-h-screen flex items-center justify-center bg-[${background.darkMode}] dark:bg-[${background.lightMode}] text-${text.lightMode} dark:text-${text.darkMode}`}
    // >
    <div
      className={`min-h-screen flex items-center justify-center text-${text.lightMode} dark:text-${text.darkMode}`}
    >
      <div className="flex flex-col space-y-3 pr-8">
        <h1 className="text-5xl font-semibold">Anidex</h1>
        <p className={`text-gray-600 dark:text-gray-600`}>
          Your guide to the world.
        </p>
        <Separator className="bg-gray-600 dark:bg-gray-600 max-w-full" />
        <p>
          Welcome to the Anidex! A comprehensive catalogue of every species on
          Earth. The Anidex will allow you to identify species you see, explore
          the diverse species of our planet, and learn about the creatures that
          bring all the life to our world!
        </p>
        <h2 className="text-5x1 font-semibold">
          Species List <ListPage />
        </h2>
        <p>
          This species list will allow you to search for any creature you want.
          Upon finding said creature, you can click on their image to get all
          sorts of useful information such as habitat, important features, and
          fun facts! If you don't have a species in mind, you can always find a
          new one using the Discover button. If you are looking for creatures
          that share characteristics, you can use the filters to narrow down
          your search.<br></br>
          <i>Hint: Try using the "Cryptid" filter to see something cool!</i>
        </p>
        <h3 className="text-5x1 font-semibold">
          What Creature is That? <IdentifierPage />
        </h3>
        <p>
          Is there an animal in front of you but you don't know what it is? Well
          don't worry because the Anidex comes equipped with species recognition
          technology. All you have to do is upload a photo of the creature and
          Anidex will send you to its respective creature card! If you don't
          have a photo of the creature and no way to take one, you can always
          search the creature by describing.
        </p>
        <h4 className="text-5x1 font-semibold">
          News <NewsPage />
        </h4>
        <p>
          Find the latest and coolest articles on different species on this
          Earth. Just search or filter through our News section to discover new
          information about a creature. Read about interesting news from recent
          scientific breakthroughs to newly discovered species.
        </p>
        <h5 className="text-5x1 font-semibold">
          Connect With Us! <SocialsPage />
        </h5>
        <p>
          Find out about upcoming features, read about the creators of Anidex,
          or just visit our social media to connect!
        </p>
      </div>
    </div>
  );
}
