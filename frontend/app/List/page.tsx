import React from "react";

const page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="space-y-3 max-w-3xl">
        <h1 className="text-5x1 font-semibold">Species List</h1>
        <p className="text-gray-400">
          This species list will allow you to search for any creature you want.
          Upon finding said creature, you can click on their image to get all
          sorts of useful information such as habitat, important features, and
          fun facts! If you don't have a species in mind, you can always find a
          new one using the Discover button. If you are looking for creatures
          that share characteristics, you can use the filters to narrow down
          your search. --Hint: try using the "Cryptid" filter to see something
          cool!--
        </p>
      </div>
    </div>
  );
};

export default page;
