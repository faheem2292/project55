"use client";
import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between bg-gray-50 p-8">
      {/* Heading */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Gallery View</h1>
        <p className="text-gray-600">A clean two-image layout with simple text.</p>
      </div>

      {/* Two Images Side by Side */}
      <div className="flex flex-col md:flex-row gap-6 mt-8">
        <Image
          src="/ccc.jfif"
          alt="Image 1"
          width={350}
          height={250}
          className="rounded-lg shadow-md"
        />
        <Image
          src="/eee.jfif"
          alt="Image 2"
          width={350}
          height={250}
          className="rounded-lg shadow-md"
        />
      </div>

      
      <div
        className="mt-8 w-full py-5  text-black text-sm text-center bg-blue-200 "
      >
        © 2025 Simple Project. All rights reserved.
      </div>
    </div>
  );
};

export default Home;
