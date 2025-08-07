"use client";
import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Image from "next/image";

interface Project {
  id: number;
  title: string;
  description: string[];
  image: string;
  tag: string[];
  gitUrl: string;
  previewUrl: string;
}

interface ProjectTagProps {
  onClick: (tag: string) => void;
  name: string;
  isSelected: boolean;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: "Sit & Style Studio: An E-commerce Marketplace",
    description: [
      "Unlocking the Power of Next.js, Sanity CMS, and Auth.js for Seamless E-commerce Website",
    ],
    image: "/images/projects/8.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/SyedaHafizaBibiAmna/Marketplace_Builder_Hackathon.git",
    previewUrl: "https://sit-and-style-studio.vercel.app/",
  },
  {
    id: 2,
    title: "Nextjs Portfolio Website",
    description: [
      "Modern portfolio built with Next.js",
      "Responsive design for all devices",
      "Showcases my web development skills"
    ],
    image: "/images/projects/9.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/SyedaHafizaBibiAmna/Amna-Portfolio/tree/main/portfolio/Q2",
    previewUrl: "https://amna-portfolio.vercel.app/",
  },
  {
    id: 2,
    title: "Simple Calculator",
    description: [
      "Interactive calculator application",
      "Built with HTML, CSS, and JavaScript",
      "Clean and intuitive interface"
    ],
    image: "/images/projects/2.jpg",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/SyedaHafizaBibiAmna/SimpleCalculator.HTML-CSS-JS.git",
    previewUrl: "https://simple-calculator-two-tau.vercel.app/",
  },
  {
    id: 3,
    title: "HTML-CSS Website",
    description: [
      "Static website built with HTML and CSS",
      "Non-responsive design (learning project)",
      "Demonstrates foundational web skills"
    ],
    image: "/images/projects/3.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/SyedaHafizaBibiAmna/HTML-CSS-WEB.git",
    previewUrl: "https://html-css-web-sepia.vercel.app/",
  },
  {
    id: 4,
    title: "TailorMade Website",
    description: [
      "Online tailor booking platform",
      "Built using Bootstrap framework",
      "Responsive design for all devices"
    ],
    image: "/images/projects/4.png",
    tag: ["All", "Mobile"],
    gitUrl: "https://github.com/SyedaHafizaBibiAmna/bootstrap-website.git",
    previewUrl: "https://tailormade-website.vercel.app/",
  },
  {
    id: 5,
    title: "Python Project",
    description: [
      "Python coding projects help build practical skills by applying concepts like data structures, file handling, and APIs in real-world scenarios.",
      " They range from beginner-friendly tasks like calculators to advanced projects such as web apps, automation tools, and machine learning models."
    ],
    image: "/images/projects/01.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/SyedaHafizaBibiAmna/PythonProject1.git",
    previewUrl: "https://milestone-5-psi.vercel.app/",
  },
  {
    id: 6,
    title: "Password Strength Meter",
    description: [
      "Interactive password strength meter",
      "Built with Streamlit",
      "Shows password strength based on criteria"
    ],
    image: "/images/projects/6 (2).png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/SyedaHafizaBibiAmna/python_assign_04",
    previewUrl: "https://pythonproject03.streamlit.app/",
  },
  {
    id: 7,
    title: "Secure Data Encryption System",
    description: [
      "Python project for secure data encryption",
      "Streamlit app for data encryption",
      "Uses AES encryption algorithm"
    ],
    image: "/images/projects/7 (2).png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/SyedaHafizaBibiAmna/python_assign_04",
    previewUrl: "https://pythonproject5-data-encryption.streamlit.app/",
  },
];

const ProjectTag = ({ onClick, name, isSelected }: ProjectTagProps) => {
  return (
    <button
      onClick={() => onClick(name)}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
        isSelected
          ? "bg-blue-500 text-white"
          : "bg-slate-800 text-slate-300 hover:bg-slate-700"
      }`}
    >
      {name}
    </button>
  );
};

const ProjectsSection = () => {
  const [tag, setTag] = useState<string>("All");
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag: string) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects" className="py-16 px-4 sm:px-8">
      <h2 className="text-center text-4xl font-bold text-white mb-12">
        My Projects
      </h2>
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <ProjectTag
          onClick={handleTagChange}
          name="All"
          isSelected={tag === "All"}
        />
        {/* <ProjectTag
          onClick={handleTagChange}
          name="Web"
          isSelected={tag === "Web"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Mobile"
          isSelected={tag === "Mobile"}
        /> */}
      </div>
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.2 }}
            className="bg-slate-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <div className="relative group">
              <Image
                src={project.image}
                alt={project.title}
                width={400}
                height={225}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  target.src = "https://via.placeholder.com/400x225";
                }}
              />
              <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Link
                  href={project.gitUrl}
                  target="_blank"
                  className="p-3 bg-blue-500 rounded-full hover:bg-blue-600 transition-colors"
                >
                  <CodeBracketIcon className="h-6 w-6 text-white" />
                </Link>
                <Link
                  href={project.previewUrl}
                  target="_blank"
                  className="p-3 bg-blue-500 rounded-full hover:bg-blue-600 transition-colors"
                >
                  <EyeIcon className="h-6 w-6 text-white" />
                </Link>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
              <ul className="space-y-2 text-slate-300">
                {project.description.map((point, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-blue-400 mr-2">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;