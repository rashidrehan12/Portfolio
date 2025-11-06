import Image from "next/image";
import Link from "next/link";
import React from "react";

const projects = [
  {
    id: 1,
    title: "AI BotBuddy",
    desc: "A real-time chat application powered by Google's Gemini AI with a modern React frontend and Node.js backend. Users can have conversations with an AI assistant that maintains context throughout the chat session.",
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express", "Gemini API", "Socket.io",],
    img: "/projectsimg/ai-bot-buddy.png",
    live: "https://ai-chat-gemini-rashid.vercel.app/",
    github: "https://github.com/rashidrehan12/AI-CHAT-GEMINI",
  },
  {
    id: 2,
    title: "RoboTranslate",
    desc: "A beautiful, futuristic translation application powered by AI that translates text between multiple languages with text-to-speech capabilities.",
    tech: ["Python", "Streamlit", "Langchain", "GROQ"],
    img: "/projectsimg/robotranslate.png",
    live: "https://robotranslate.streamlit.app/",
    github: "https://github.com/rashidrehan12/translation-app",
  },
  {
    id: 3,
    title: "Summaraiii",
    desc: "Summaraiii is an intelligent AI-powered content summarization web application that helps content creators, researchers, and students extract essential information from multiple sources while filtering out irrelevant content.",
    tech: ["Python", "Streamlit", "Langchain", "GROQ"],
    img: "/projectsimg/summaraii.png",
    live: "https://summaraiii.streamlit.app/",
    github: "https://github.com/rashidrehan12/Summaraii",
  },
  {
    id: 4,
    title: "Face Expression Detector",
    desc: "A real-time facial expression detection web application that uses AI to analyze and recognize emotions through your webcam.",
    tech: ["JavaScript", "FaceAPI", "HTML", "CSS"],
    img: "/projectsimg/faceExpression.png",
    live: "https://face-expression-detector-sooty.vercel.app/",
    github: "https://github.com/rashidrehan12/Face-Expression-Detector.git",
  },
];

const Projects = ({ limit }) => {
  const visibleProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <section className="py-16 px-6 md:px-16">
      {/* Title */}
      <div className="flex flex-col md:flex-row items-center gap-3 mb-12">
        <h1 className="text-4xl md:text-4xl font-semibold text-gray-800">Projects</h1>
        <div className="hidden md:flex w-[70%] h-1 rounded bg-gray-700 ml-3 mt-2 md:mt-4"></div>
        <div className="hidden md:flex h-4 w-4 bg-gray-700 rounded-full mt-4"></div>
      </div>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {visibleProjects.map((proj) => (
          <div
            key={proj.id}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
          >
            {/* Project Image */}
            <div className="relative w-full h-52 sm:h-60 md:h-64 lg:h-72 overflow-hidden rounded-t-2xl">
              <Image
                src={proj.img}
                alt={proj.title}
                 fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Project Info */}
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-2 text-gray-800">{proj.title}</h2>
              <p className="text-gray-600 text-sm mb-4">{proj.desc}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {proj.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs bg-gray-200 px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <a
                  href={proj.live}
                  target="_blank"
                  className="px-4 py-2 text-sm bg-gray-800 text-white rounded-lg hover:bg-gray-600 transition"
                >
                  Live Demo
                </a>
                <a
                  href={proj.github}
                  target="_blank"
                  className="px-4 py-2 text-sm border border-gray-800 text-gray-800 rounded-lg hover:bg-gray-800 hover:text-white transition"
                >
                  Code
                </a>
              </div>
            </div>
          
          </div>
          
        ))}
      </div>
    
    </section>
  );
};

export default Projects;
