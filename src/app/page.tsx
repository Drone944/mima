"use client";

import React from "react";
import Image from "next/image";
import { useState } from "react";
import SelectableButton from "@/components/selectablebutton";
import Drawer from "@/components/drawer";
import DrawerButton from "@/components/drawerbutton";

export default function HomePage() {
  const [active, setActive] = useState("mission");
  const [rightDrawerOpen, setRightDrawerOpen] = useState(false);
  //const [leftDrawerOpen, setLeftDrawerOpen] = useState(false);

  return (
    <section className="p-4 text-center bg-white">
      <div>
        {/* Open Drawer Button */}
        <div className="flex justify-end mt-8 mx-8">
          <button
            onClick={() => setRightDrawerOpen(true)}
            className="px-4 py-2 bg-black text-white rounded"
          >
            Districts
          </button>
        </div>
        <Drawer isOpen={rightDrawerOpen} onClose={() => setRightDrawerOpen(false)}>
          <DrawerButton label="Alappuzha" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Ernakulam" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Idukki" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Kannur" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Kasaragod" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Kollam" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Kottayam" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Kozhikode" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Malappuram" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Palakkad" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Pathanamthitta" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Thiruvananthapuram" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Thrissur" onClick={() => setRightDrawerOpen(false)} />
          <DrawerButton label="Wayanad" onClick={() => setRightDrawerOpen(false)} />
        </Drawer>
      </div>
      <div className="flex justify-center">
        <Image
          src="/mima_logo.png"
          alt="MIMA Logo"
          width={300}
          height={400}
          className="mx-auto"
        />
      </div>
      <h1 className="text-4xl font-bold text-black mt-6">Welcome to MIMA.</h1>
      <p className="mt-4 text-lg text-gray-700">
        The Modular Interior Manufacturers Association is dedicated to promoting
        and supporting the modular interior industry.
      </p>
      <a
        href="/about"
        className="mt-6 inline-block px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition"
      >
        Learn More
      </a>
      <div className="flex justify-center space-x-4 mt-8">
        <SelectableButton
          selected={active === "mission"}
          onClick={() => setActive("mission")}
        >
          Mission
        </SelectableButton>

        <SelectableButton
          selected={active === "vision"}
          onClick={() => setActive("vision")}
        >
          Vision
        </SelectableButton>
      </div>
      {/* Tab Content */}
      <div className="mt-6 flex justify-center w-full">
        <div className="mt-6 p-4 text-center text-black">
          {active === "mission" && <p>"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."</p>}
          {active === "vision" && <p>"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?"</p>}
        </div>
      </div>
      <h1 className="text-4xl font-bold text-black mt-6">Our State Committee:</h1>
    </section>
  );
}
