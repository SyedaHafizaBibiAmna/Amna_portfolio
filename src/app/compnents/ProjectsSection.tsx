"use client";
import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { CodeBracketIcon, EyeIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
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
  technologies?: string[];
}

interface ProjectTagProps {
  onClick: (tag: string) => void;
  name: string;
  isSelected: boolean;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: "Sit & Style Studio",
    description: [
      "E-commerce marketplace built with Next.js",
      "Integrated Sanity CMS for content management",
      "Implemented Auth.js for secure authentication"
    ],
    image: "/images/projects/8.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/SyedaHafizaBibiAmna/Marketplace_Builder_Hackathon.git",
    previewUrl: "https://sit-and-style-studio.vercel.app/",
    technologies: ["Next.js", "Sanity CMS", "Tailwind CSS"]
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
// ... (rest of your projects with technologies array added)
];

const ProjectTag = ({ onClick, name, isSelected }: ProjectTagProps) => {
  return (
    <motion.button
      onClick={() => onClick(name)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
        isSelected
          ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
          : "bg-slate-800 text-slate-300 hover:bg-slate-700"
      }`}
    >
      {name}
    </motion.button>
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
    animate: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    },
    hover: {
      y: -10,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3)"
    }
  };

  const techVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.3
      }
    })
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-8 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center text-4xl font-bold text-white mb-4"
        >
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Projects</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center text-lg text-slate-300 mb-12 max-w-3xl mx-auto"
        >
          Here are some of my featured projects. Click on any project to learn more about the technologies used and see it in action.
        </motion.p>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {["All"].map((tagName) => (
            <ProjectTag
              key={tagName}
              onClick={handleTagChange}
              name={tagName}
              isSelected={tag === tagName}
            />
          ))}
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                initial="initial"
                animate={isInView ? "animate" : "initial"}
                whileHover="hover"
                custom={index}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="bg-slate-800 rounded-xl overflow-hidden shadow-2xl h-full flex flex-col border border-slate-700 hover:border-blue-500 transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        target.src = "https://via.placeholder.com/600x400";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <div className="flex gap-3">
                        <Link
                          href={project.gitUrl}
                          target="_blank"
                          className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-all flex items-center gap-1 text-sm"
                        >
                          <CodeBracketIcon className="h-4 w-4" />
                          Code
                        </Link>
                        <Link
                          href={project.previewUrl}
                          target="_blank"
                          className="p-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition-all flex items-center gap-1 text-sm"
                        >
                          <EyeIcon className="h-4 w-4" />
                          Live Demo
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 flex-grow">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-white">{project.title}</h3>
                      <ArrowTopRightOnSquareIcon className="h-5 w-5 text-slate-400 group-hover:text-blue-400 transition-colors" />
                    </div>
                    
                    <ul className="space-y-2 text-slate-300 mb-4">
                      {project.description.map((point, idx) => (
                        <li key={idx} className="flex items-start text-sm">
                          <span className="text-blue-400 mr-2 mt-1">•</span>
                          {point}
                        </li>
                      ))}
                    </ul>

                    {project.technologies && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.technologies.map((tech, i) => (
                          <motion.span
                            key={tech}
                            custom={i}
                            initial="hidden"
                            animate="visible"
                            variants={techVariants}
                            className="text-xs px-3 py-1 bg-slate-700 rounded-full text-blue-300"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-slate-400">No projects found for this category.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;