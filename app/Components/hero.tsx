"use client";

import Image from "next/image";
import Button from "../Button";

const Hero = () => {
  return (
    // mt-12 creates proper separation between your Navbar and Hero section
    // Change your current opening section tag to look exactly like this:
<section className="max-container padding-container flex flex-col gap-20 pt-16 pb-32 md:gap-28 xl:flex-row relative">
      {/* MAP BACKGROUND: Lowered and stabilized */}
      <div className="absolute right-0 top-12 h-[600px] w-full xl:w-[55%] bg-pattern-2 bg-cover bg-center z-0 pointer-events-none" 
           style={{ backgroundImage: "url('/pattern-bg.png')" }} />

      {/* LEFT COLUMN CONTAINER */}
      <div className="relative z-20 flex flex-1 flex-col xl:w-1/2">
        <div className="relative">
          <Image
            src="/camp.svg"
            alt="camp image"
            width={50}
            height={50}
            className="absolute left-[-5px] top-[-45px] w-10 lg:w-12" 
          />
          <h1 className="bold-52 lg:bold-88 text-black leading-tight">
            Putuk Truno <br /> Camp Area
          </h1>
        </div>

        <p className="regular-16 mt-6 text-gray-30 max-w-[520px]">
          We want to be on each of your journeys seeking the satisfaction of
          seeing the incorruptible beauty of nature. We can help you on an
          adventure around the world in just one app
        </p>

        {/* REVIEWS ROW */}
        <div className="my-11 flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2">
            {Array(5)
              .fill(1)
              .map((_, index) => (
                <Image src="/star.svg" key={index} alt="star" width={24} height={24} />
              ))}
          </div>
          <p className="bold-16 lg:bold-20 text-gray-90">
            198k
            <span className="regular-16 lg:regular-20 ml-2 underline text-gray-50">
              Excellent Reviews
            </span>
          </p>
        </div>

        {/* ACTION BUTTONS ROW */}
        <div className="flex flex-col w-full gap-4 sm:flex-row items-center">
          <Button type="button" title="Download App" variant="btn_green" />
          <Button
            type="button"
            title="How we work?"
            icon="/play.svg"
            variant="btn_white_text"
          />
        </div>
      </div>

      {/* RIGHT COLUMN CONTAINER (The Destination Box Fixes) */}
      <div className="relative flex flex-1 items-start justify-center xl:justify-end z-20 mt-12 xl:mt-0">
        <div className="relative flex w-[290px] flex-col gap-6 rounded-3xl bg-green-90 px-7 py-8 shadow-2xl min-h-[210px]">
          
          {/* Destination Location Content Block */}
          <div className="flex flex-col gap-1 w-full">
            <div className="flex items-center justify-between">
              <p className="text-[16px] font-[400] text-gray-20">Location</p>
              <Image src="/close.svg" alt="close" width={24} height={24} className="cursor-pointer" />
            </div>
            <p className="text-[20px] font-[700] text-white">Aguas Calientes</p>
          </div>

          {/* Metric Stats Footer Blocks */}
          <div className="flex items-center justify-between gap-6 w-full mt-auto">
            <div className="flex flex-col gap-1">
              <p className="text-[14px] font-[400] text-gray-20">Distance</p>
              <p className="text-[18px] font-[700] text-white whitespace-nowrap">173.28 mi</p>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-[14px] font-[400] text-gray-20">Elevation</p>
              <p className="text-[18px] font-[700] text-white whitespace-nowrap">2.040 km</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;