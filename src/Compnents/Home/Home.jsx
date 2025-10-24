import React from "react";
import logo from "../../assets/avataaars.svg";

export default function Home() {
  return (
    <>
      <div className="home bg-[#1abc9c] flex justify-center items-center h-screen">
        <div className="container">
          <div className="home-content text-center text-white">
            <div className="flex justify-center">
              <img src={logo} alt="man" className="w-65 mb-10" />
            </div>
            <div className="home-title">
              <h2 className="uppercase font-bold text-4xl mb-3">
                start framework
              </h2>
              <div className="flex items-center justify-center">
                <div className="h-[4px] w-20 bg-white"></div>
                <div className="mx-3 text-xl">
                  <i className="fas fa-star"></i>
                </div>
                <div className="h-[4px] w-20 bg-white"></div>
              </div>
            </div>

            <div className="text-lg mt-3">
              Graphic Artist - Web Designer - Illustrator
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
