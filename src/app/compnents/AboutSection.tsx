"use client";
import React, { useTransition, useState, useEffect, useRef } from 'react';
import TabButton from "./TabButton";

// Define interface for Lottie animation instance
interface LottieAnimation {
  destroy(): void;
}

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [, startTransition] = useTransition();
  const animationContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let anim: LottieAnimation | null = null;
    let isMounted = true;
    const container = animationContainer.current;

    const loadAnimation = async () => {
      const lottie = await import('lottie-web');
      if (container && isMounted) {
        anim = lottie.default.loadAnimation({
          container: container,
          renderer: "svg",
          loop: true,
          autoplay: true,
          path: "/assets/project.json"
        }) as LottieAnimation;
      }
    };

    loadAnimation();

    return () => {
      isMounted = false;
      if (anim) {
        anim.destroy();
      }
      if (container) {
        container.innerHTML = "";
      }
    };
  }, []);

 const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <div className="space-y-4">
        {/* Technical Skills */}
        <div className="space-y-3">
          <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-lg tracking-wide flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-400 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 20v-6m0 0V4m0 10l-3-3m3 3l3-3" /></svg>
            Technical Skills
          </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                {name: "HTML",  color: "bg-orange-500"},
                {name: "CSS",  color: "bg-blue-500"},
                {name: "Bootstrap5",  color: "bg-blue-500"},
                {name: "TypeScript", color: "bg-sky-500"},
                {name: "Next.js", color: "bg-slate-500"},
                {name: "Python",  color: "bg-yellow-500"},
                {name: "Agentic AI Developer", level: "Agentic SDK's-Ongoing", color: "bg-yellow-500"},
                {name: "Sanity CMS",  color: "bg-pink-500"}
              ].map((skill, index) => (
                <div key={index} className="group flex items-start p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800/70 transition-colors">
                  <div className="flex-shrink-0 p-1.5 mt-0.5 mr-3">
                    <div className={`w-3 h-3 ${skill.color} rounded-full group-hover:opacity-80 transition-colors`}></div>
                  </div>
                  <div>
                    <p className="text-slate-100">{skill.name}</p>
                    <p className="text-xs text-slate-400">{skill.level}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        {/* HR Skills */}
        <div className="space-y-3">
          <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-teal-400 to-emerald-400 drop-shadow-lg tracking-wide flex items-center gap-2">
            <svg className="w-6 h-6 text-green-400 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 20v-6m0 0V4m0 10l-3-3m3 3l3-3" /></svg>
            HR Specializations
          </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                {name: "Human Resource Management", level: "Advanced", color: "bg-green-500"},
                {name: "Talent Acquisition", level: "Advanced", color: "bg-teal-500"},
                {name: "Employee Onboarding", level: "Advanced", color: "bg-emerald-500"}
              ].map((skill, index) => (
                <div key={index} className="group flex items-start p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800/70 transition-colors">
                  <div className="flex-shrink-0 p-1.5 mt-0.5 mr-3">
                    <div className={`w-3 h-3 ${skill.color} rounded-full group-hover:opacity-80 transition-colors`}></div>
                  </div>
                  <div>
                    <p className="text-slate-100">{skill.name}</p>
                    <p className="text-xs text-slate-400">{skill.level}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Education",
    id: 'education',
    content: (
      <div className="space-y-3">
        <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-purple-400 drop-shadow-lg tracking-wide flex items-center gap-2">
          <svg className="w-6 h-6 text-indigo-400 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 20v-6m0 0V4m0 10l-3-3m3 3l3-3" /></svg>
          Education
        </h3>
          <div className="group flex items-start p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800/70 transition-colors">
            <div className="flex-shrink-0 p-1.5 mt-0.5 mr-3">
              <div className="w-3 h-3 bg-indigo-500 rounded-full group-hover:bg-indigo-400 transition-colors"></div>
            </div>
            <div>
              <p className="text-slate-100 font-medium">Bachelor of Business Administration</p>
              <p className="text-sm text-indigo-400/90">Specialization in Human Resource Management</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Certifications",
    id: "certifications",
    content: (
      <div className="space-y-4">
        <div className="space-y-3">
          <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 drop-shadow-lg tracking-wide flex items-center gap-2">
            <svg className="w-6 h-6 text-pink-400 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 20v-6m0 0V4m0 10l-3-3m3 3l3-3" /></svg>
            Key Certifications
          </h3>
            <div className="group flex items-start p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800/70 transition-colors">
              <div className="flex-shrink-0 p-1.5 mt-0.5 mr-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full group-hover:bg-blue-400 transition-colors"></div>
              </div>
              <div>
                <p className="text-slate-100 font-medium">SAP S/4HANA Sales 1809</p>
                <p className="text-sm text-blue-400/90">SAP Global Certification</p>
              </div>
            </div>
            <div className="group flex items-start p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800/70 transition-colors">
              <div className="flex-shrink-0 p-1.5 mt-0.5 mr-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full group-hover:bg-purple-400 transition-colors"></div>
              </div>
              <div>
                <p className="text-slate-100 font-medium">AI, Web 3.0 & Metaverse</p>
                <p className="text-sm text-purple-400/90">Governor Sindh Initiative</p>
              </div>
            </div>
            <div className="group flex items-start p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800/70 transition-colors">
              <div className="flex-shrink-0 p-1.5 mt-0.5 mr-3">
                <div className="w-3 h-3 bg-emerald-500 rounded-full group-hover:bg-emerald-400 transition-colors"></div>
              </div>
              <div>
                <p className="text-slate-100">S.M.I.T Program</p>
                <p className="text-sm text-slate-400">Saylani Mass I.T Training</p>
              </div>
            </div>
          </div>

         <div className="space-y-3">
          <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-400 via-gray-400 to-blue-400 drop-shadow-lg tracking-wide flex items-center gap-2">
            <svg className="w-6 h-6 text-slate-400 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 20v-6m0 0V4m0 10l-3-3m3 3l3-3" /></svg>
            Professional Development
          </h3>
            <ul className="space-y-2.5 pl-1">
              {[
                {name: "English for Career Development", issuer: "University of Pennsylvania"},
                {name: "Talent Acquisition", issuer: "HRCI"},
                {name: "Hiring and Onboarding Employees", issuer: "University of Minnesota"},
                {name: "Preparing To Manage Human Resources", issuer: "University of Minnesota"}
              ].map((course, index) => (
                <li key={index} className="flex items-start group">
                  <div className="flex-shrink-0 p-1 mt-1 mr-2">
                    <div className="w-2 h-2 bg-slate-600 rounded-full group-hover:bg-slate-500 transition-colors"></div>
                  </div>
                  <div>
                    <p className="text-slate-200">{course.name}</p>
                    <p className="text-xs text-slate-500">{course.issuer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ),
    }
  ];

  const handleTabChange = (id: string) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className='text-white' id="about">
      <div className='md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16'>
        <div 
          ref={animationContainer} 
          className="w-full h-[400px]" 
          style={{ width: '100%', height: '400px' }}
        />
        
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className='text-4xl font-bold text-slate-300 mb-4'>About Me</h2>
          <p className="text-base lg:text-lg text-slate-300 leading-relaxed">
            HR strategist turned web developer, I bridge people and technology. 
            My dual expertise enables me to craft digital solutions that 
            enhance both user experience and workplace productivity. 
            Passionate about building tools that empower teams and streamline HR processes.
          </p>
          
          <div className='flex flex-row justify-start mt-8 space-x-2'>
            <TabButton 
              selectTab={() => handleTabChange("skills")} 
              active={tab === "skills"}
            >
              Skills
            </TabButton>
            
            <TabButton 
              selectTab={() => handleTabChange("education")} 
              active={tab === "education"}
            >
              Education
            </TabButton>
            
            <TabButton 
              selectTab={() => handleTabChange("certifications")} 
              active={tab === "certifications"}
            >
              Certifications
            </TabButton>
          </div>
          
          <div className='mt-8'>
            {TAB_DATA.find((t) => t.id === tab)?.content}
          </div>
        </div> 
      </div>
    </section>
  );
};

export default AboutSection;