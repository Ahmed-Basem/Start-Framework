import React from "react";
import port1 from "../../assets/poert1.png";
import port2 from "../../assets/port2.png";
import port3 from "../../assets/port3.png";

export default function Portfolio() {
  return (
    <>
      <div className="portfolio h-screen flex justify-center items-center pt-40">
        <div className="container">
          <div className="portfolio-title text-center text-slate-800">
            <h2 className="uppercase font-bold text-4xl mb-3">
              portfolio component
            </h2>
            <div className="flex items-center justify-center">
              <div className="h-[4px] w-20 bg-slate-800"></div>
              <div className="mx-3 text-xl">
                <i className="fas fa-star"></i>
              </div>
              <div className="h-[4px] w-20 bg-slate-800"></div>
            </div>
          </div>

          <div className="portfolio-content">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-40">
              {[port1, port2, port3, port1, port2, port3].map((img, index) => (
                <div
                  key={index}
                  className="relative rounded-xl overflow-hidden group"
                >
                  <img
                    src={img}
                    alt="Portfolio item"
                    className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-[#1EBC9C] opacity-0 group-hover:opacity-85 transition-opacity duration-300"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
