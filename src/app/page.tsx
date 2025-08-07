import HeroSection from "./compnents/HeroSection";
import Navbar from "./compnents/Navbar";
import ProjectsSection from "./compnents/ProjectsSection";
import EmalSection from "./compnents/EmailSection";
import Footer from "./compnents/Footer";
import AchievementsSection from "./compnents/AchievementsSection";
import AboutSection from './compnents/AboutSection';

export default function Home(){
  return(
    <main className="h-screen overflow-y-scroll bg-gradient-to-b from-slate-900 to-slate-800">
      <Navbar />
      <div className="container mt-24 mx-auto px-12 py-4">
      <HeroSection/>
      <AchievementsSection/>
      <AboutSection />
      <ProjectsSection/>
      <EmalSection/>
      
      </div>
    <Footer/>
    </main>
  )
}