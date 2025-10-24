import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  // const [expand, setExpand] = useState(false);
  return (
    <>


      <nav className="bg-[#2c3e50] py-8 text-white">
        <div className="container mx-auto">
          <div className="flex justify-around items-center gap-115">
            <div className="uppercase font-bold text-3xl">
              <NavLink to={"/"}>start framework</NavLink>
            </div>

            <div>
              <ul className="lg:flex gap-7 uppercase font-semibold text-xl mt-3">
                <li>
                  <NavLink to={"about"}>About</NavLink>
                </li>
                <li>
                  <NavLink to={"portfolio"}>Portfolio</NavLink>
                </li>
                <li>
                  <NavLink to={"contact"}>Contact</NavLink>
                </li>
              </ul>
            </div>

            {/* {expand && (
              <ul className="space-y-4 font-bold text-2xl uppercase">
                <li>
                  <NavLink to={"about"}>About</NavLink>
                </li>
                <li>
                  <NavLink to={"portofolio"}>Portofolio</NavLink>
                </li>
                <li>
                  <NavLink to={"contact"}>Contact</NavLink>
                </li>
              </ul>
            )} */}



          </div>
        </div>
      </nav>
    </>
  );
}


















