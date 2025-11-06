"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LinkIcon } from "lucide-react";

const Achieve = () => {
  // State to handle which certificate is currently open in popup
  const [selected, setSelected] = useState(null);

  // Certificate data — add your real image URLs or paths here
  const certificates = [
    
    {
      id: 1,
      title: "Job Ready Cohort: Web + DSA + Aptitude",
      img: "/certificates/Cohort.jpg", 
      link:"https://sheryians.com/certificate/verify/2622e8a0"
    },
    {
      id: 2,
      title: "Backend Domination",
      img: "/certificates/Backend.jpg",
      link:"https://www.sheryians.com/certificate/verify/6056573b"
    },
    {
      id: 3,
    title: "NPTEL - Programming in Java",
      img: "/certificates/nptel.png",
      link:"https://drive.google.com/file/d/1dLM0mgS-kybe9q8kWlH4j1y01YrbGgz0/view"
    },
    {
      id: 4,
      title: "Certificate of Excellence - Ja",
      img: "/certificates/CNexce.jpg",
      link:"https://certificate.codingninjas.com/view/9fe1224ad18e1eee"
    },
    // {
    //   id: 5,
    //   title: "Introduction to Java",
    //   img: "/certificates/CNjava.jpg",
    //   link:"https://certificate.codingninjas.com/view/14a05a6f57a48348"
    // }
  ];

  return (
    <div className="min-h-screen w-full  py-16 px-6 md:px-20">
      {/* Section Heading */}
      <div className="flex flex-col md:flex-row items-center gap-3 mb-12">
        <h1 className="text-4xl md:text-5xl font-semibold text-gray-800">
          Certifications
        </h1>
        <div className="hidden md:flex w-[70%] h-1 rounded bg-gray-700 ml-3 mt-2 md:mt-4"></div>
        <div className="hidden md:flex h-4 w-4 bg-gray-700 rounded-full mt-4"></div>
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            onClick={() => setSelected(cert)} 
            className="group cursor-pointer bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300"
          >
            <div className="relative h-65 w-full overflow-hidden">
              <Image
                src={cert.img}
                alt={cert.title}
                fill
                className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4 text-center">
              <h3 className="text-lg font-medium text-gray-800">{cert.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)} // close on outside click
          className="fixed inset-0 bg-[#0a0f2d]/80 flex items-center justify-center z-50"
        >
          <div
            className="relative bg-red-100 p-4 rounded-xl shadow-2xl max-w-3xl w-[90%]"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          >
            <Image
              src={selected.img}
              alt={selected.title}
              width={1000}
              height={700}
              className="w-full h-auto rounded-lg"
            />
            <h2 className="items-center flex gap-3 justify-center  text-2xl mt-4 font-semibold text-gray-800">
              {selected.title}
              <Link href={selected.link} > <LinkIcon/> </Link>
            </h2>
            

            {/* Close Button */}
            <button
              onClick={() => setSelected(null)}
              className="absolute top-1 right-1 text-gray-600 text-6xl font-bold hover:text-red-400"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Achieve;
