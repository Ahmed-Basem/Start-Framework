import React from "react";
export default function Footer() {
  return (
    <>
      <div className="bg-[#2c3e50] w-full text-white">
        <div className="mx-auto max-w-8xl px-6 py-25">
          <div className="grid gap-12 md:grid-cols-3">
            <div className="text-center">
              <h3 className="mb-3 uppercase text-2xl font-bold">location</h3>
              <p className="pb-2">2215 John Daniel Drive</p>
              <p>Clark, Mo 65243</p>
            </div>

            <div className="text-center">
              <h3 className="mb-4 uppercase text-2xl font-bold">
                around the web
              </h3>
              <ul className="flex items-center justify-center gap-4">
                <li>
                  <a
                    href="#"
                    aria-label="Facebook"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition  hover:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                  >
                    <i className="fab fa-facebook-f text-lg"></i>
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    aria-label="Twitter"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition  hover:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                  >
                    <i className="fab fa-twitter text-lg"></i>
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    aria-label="LinkedIn"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition  hover:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                  >
                    <i className="fab fa-linkedin-in text-lg"></i>
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    aria-label="Website"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition  hover:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                  >
                    <i className="fas fa-globe text-lg"></i>
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-center">
              <h3 className="mb-3 uppercase text-2xl font-bold">
                ABOUT FREELANCER
              </h3>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by
                Route
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 py-5 text-center text-sm text-white">
        Copyright © Your Website 2025
      </div>
    </>
  );
}
