"use client";
import React from "react";
import LightRays from "./LightRays";
import servingtray from '../public/tray.svg'
const HeroSession = () => {
  return (
    <div className="relative w-full h-[50vh] md:h-[90vh] overflow-hidden items-center justify-center bg-slate-950">

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1}
          lightSpread={1.8}
          rayLength={3}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0}
          distortion={0.9}
          pulsating
          fadeDistance={1}
          saturation={1.6}
          className="w-full h-full"
        />
      </div>

      {/* Hero  CONTENT */}
      <div  className="relative z-10 flex items-center top-0 w-full flex-col gap-4 h-full justify-center  text-white">
      <div className="md:text-7xl text-5xl w-2/3 md:w-1/2  font-bold  text-center  flex md"> Your Fleet is Your Asset</div>

      <div className=" flex md:mx-4  w-2/3 md:w-1/2">Track all your customers' fleet  from the comfort of  your home</div>

      {/**call to action  */}
<div className="  flex "> 
  <button className="flex mx-3 p-3 rounded-md text-slate-800 bg-slate-50">Get Started</button> 
    <button className="flex  p-3 rounded-md text-slate-50 bg-checkred">Dashboard</button> 

  </div>
      </div>

    </div>
  );
};

export default HeroSession;