import Header from "../components/Header";
import karthik from "../assets/karthik.png";
import { Typewriter } from "react-simple-typewriter";
import { MdArrowDownward, MdArrowForward, MdCastForEducation, MdCode, MdDownload } from "react-icons/md";
import {
  HiOutlineCalendarDays,
  HiOutlineCodeBracket,
  HiOutlineAcademicCap,
  HiOutlineMapPin,
  HiArrowRight,
  HiArrowDown,
} from "react-icons/hi2";
import AboutCard from "../components/AboutCard";
import SkillLogo from "../components/SkillLogo";
import JS from '../assets/JavaScript.png'
import Java from '../assets/Java.png'
import C from '../assets/C.png'
import React from '../assets/react.svg'
import Git from '../assets/Git.png'
import HTML from '../assets/HTML.png'
import CSS from '../assets/CSS.png'
import wasteProject from '../assets/wasteProject.png'
import HomeProjectCard from "../components/HomeProjectCard";
import hospital from "../assets/hospital.png"
import Footer from "../components/Footer";
const HomePage = () => {
  return (
    <div>
      <div className="pb-20 ">
        <Header />
      </div>

      <div className=" min-h-screen bg-gray-100 mx-20 my-2 rounded-2xl flex flex-col justify-center items-center gap-y-10">
        {/* <p className=" bg-white px-5 py-2 rounded-full  shadow-2xl text-black">
          FULL STACK DEVELOPER
        </p> */}
        <div className="flex justify-center items-center">
          <h1 className="text-8xl">
            <Typewriter
              words={["Hi, I'm Karthik JT"]}
              loop={1}
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={0}
              delaySpeed={1000}
            />
          </h1>
        </div>
        <img className="size-90 rounded-full" src={karthik} alt="" />
        <h1 className="text-xl">
          I build Scalable Web Apps and Enjoy Turning Ideas into Real-World
          Solutions
        </h1>
        <a href="#about">
          <HiArrowDown className="size-10" />
        </a>
        
      </div>
      <section id="about" className="grid grid-cols-2 max-w-7xl mx-auto">
        <section className="mt-20 w-full flex flex-col justify-center items-start gap-y-3 ">
          <h1 className="text-gray-600 pl-2 text-lg">ABOUT ME</h1>
          <h1 className="text-6xl w-full">Building Solutions with Code.</h1>
          <p className="text-gray-700 mt-5 w-full text-xl">
            I'm a Full Stack Developer who loves crafting clean, efficient and
            impactful web applications. I focus on writing clean code, designing
            intuitive user experiences and continuously learning new
            technologies.
          </p>
          <div className="flex mt-5 gap-x-10">
            <button className=" flex justify-center items-center text-lg bg-black text-white px-5 py-2 rounded-lg shadow-2xl gap-x-5">
              View My Work <MdArrowForward />
            </button>
            <button className=" flex justify-center items-center text-lg text-black border px-5 py-2 rounded-lg shadow-md gap-x-5">
              Download Resume <MdDownload />
            </button>
          </div>
        </section>
        <section className="flex mt-40 justify-center gap-x-8">
          <div className="flex flex-col gap-y-19 ">
            <HiOutlineAcademicCap className="size-10" />
            <HiOutlineCodeBracket className="size-10" />
            <HiOutlineMapPin className="size-10"/>
          </div>
          <div className="flex flex-col gap-y-16 ">
            <AboutCard title="Education" subtitle="B.E in Information Science" />
            <AboutCard title="Projects" subtitle="2+ Completed" />
            <AboutCard title="Location" subtitle="Bengaluru, India" />
          </div>
        </section>
      </section>
      <section className="flex flex-col mb-32 items-center mt-28 gap-y-5">
        <h1 className="text-lg text-gray-800">TECH STACK</h1>
        <h1 className="text-6xl">Technologies I work with.</h1>
        <div className="flex gap-x-8 mt-7">
          <SkillLogo src={JS} desc="JavaScript" />
          <SkillLogo src={Java} desc="Java" />
          <SkillLogo src={C} desc="C" />
          <SkillLogo src={React} desc="React.js" />
          <SkillLogo src={Git} desc="Git & GitHub" />
          <SkillLogo src={HTML} desc="HTML" />
          <SkillLogo src={CSS} desc="CSS" />
        </div>
      </section>
      <section className="flex flex-col mb-30 items-center gap-y-5" >
        <h1 className="text-gray-600 pl-2 text-lg">FEATURED PROJECTS</h1>
        <h1 className="text-6xl">Some things I've built.</h1>
        <div className="flex gap-x-5 mt-10">
          <HomeProjectCard src={wasteProject} heading="Waste Detection Using Explainable AI" description="AI-powered waste classification system using deep learning with Explainable AI techniques for transparent predictions." />
          <HomeProjectCard src={hospital} heading="Hospital Management System" description="A responsive web application for managing patient records, doctor assignments, and billing information." />
        </div>
      </section>
      <section className="flex justify-between max-w-4xl mx-auto mb-20 items-center gap-y-5 bg-gray-50 p-6 rounded-2xl shadow-md border border-gray-100">
        <div className="flex flex-col">
          <h1 className="text-gray-600 pl-2 text-lg pb-3">LET'S CONNECT</h1>
          <h1 className="text-4xl">Have a project in mind?</h1>
          <h1 className="text-4xl w-3/4">Let's build something great together.</h1>
        </div>
        <div className="w-1/2 flex flex-col items-start gap-y-3">
          <p className="">I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision</p>
          
          <button className="flex bg-black px-5 py-2 text-white items-center justify-between w-1/2 rounded-lg">
            Get in Touch <HiArrowRight />
          </button>
        </div>
        
      </section>
      <Footer />
    </div>
  );
};

export default HomePage;
