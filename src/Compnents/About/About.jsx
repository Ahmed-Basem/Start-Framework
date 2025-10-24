import React from "react";

export default function About() {
  return (
    <>
      <div className="about bg-[#1abc9c] flex justify-center items-center h-screen">
        <div className="container">
          <div className="about-content pt-15">
            <div className="about-title text-center text-white">
              <h2 className="uppercase font-bold text-4xl mb-3">
                about component
              </h2>
              <div className="flex items-center justify-center">
                <div className="h-[4px] w-20 bg-white"></div>
                <div className="mx-3 text-xl">
                  <i className="fas fa-star"></i>
                </div>
                <div className="h-[4px] w-20 bg-white"></div>
              </div>
            </div>
            <div className="flex justify-center text-white gap-10">
              <div>
                <p>
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes <br /> the complete source files including
                  HTML, CSS, and JavaScript as well as <br /> optional SASS
                  stylesheets for easy customization.
                </p>
              </div>

              <div>
                <p>
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes <br /> the complete source files including
                  HTML, CSS, and JavaScript as well as <br /> optional SASS
                  stylesheets for easy customization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
