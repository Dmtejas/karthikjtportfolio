import Header from "../components/Header";
import karthik from "../assets/karthik.png";
import { Typewriter } from "react-simple-typewriter";
import resume from '../assets/Karthik_JT_Resume_Final.pdf'
import {
  MdArrowDownward,
  MdArrowForward,
  MdCastForEducation,
  MdCode,
  MdDownload,
} from "react-icons/md";
import {
  HiOutlineCalendarDays,
  HiOutlineCodeBracket,
  HiOutlineAcademicCap,
  HiOutlineMapPin,
  HiArrowRight,
  HiArrowDown,
  HiArrowDownOnSquareStack,
  HiArrowDownCircle,
} from "react-icons/hi2";
import AboutCard from "../components/AboutCard";
import SkillLogo from "../components/SkillLogo";
import JS from "../assets/JavaScript.png";
import Java from "../assets/Java.png";
import C from "../assets/C.png";
import React from "../assets/react.svg";
import Git from "../assets/Git.png";
import HTML from "../assets/HTML.png";
import CSS from "../assets/CSS.png";
import wasteProject from "../assets/wasteProject.png";
import HomeProjectCard from "../components/HomeProjectCard";
import hospital from "../assets/hospital.png";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
const HomePage = () => {
  const navigate = useNavigate();

  return (
    <motion.div
     
    >
      <div className=" pb-20 ">
        <Header />
      </div>

      <motion.div
        initial={{
          y: 420,
        }}
        animate={{
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className=" min-h-screen bg-gray-100 lg:mx-auto my-2 rounded-2xl flex flex-col justify-center items-center gap-y-8 lg:max-w-7xl max-w-xs mx-auto"
      >
        {/* <p className=" bg-white px-5 py-2 rounded-full  shadow-2xl text-black">
          FULL STACK DEVELOPER
        </p> */}
        <div className="flex flex-col gap-y-5 justify-center items-center">
          <motion.h1
            initial={{
              scale: 3,
            }}
            animate={{
              scale: 1,
            }}
            transition={{
              duration: 0.6,
            }}
            className="lg:text-md text-xs text-blue-600 bg-blue-100 px-4 py-2 rounded-md"
          >
            FULL STACK DEVELOPER
          </motion.h1>
          <motion.h1 
          initial={{
            scale: 3
          }}

          animate={{
            scale: 1
          }}

          transition={{
            duration: 0.6
          }}
          className="lg:text-8xl text-4xl">
            <Typewriter
              words={["Hi, I'm Karthik JT"]}
              loop={1}
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={0}
              delaySpeed={1000}
            />
          </motion.h1>
        </div>
        <motion.img
          animate={{ rotate: [-2, 1, -2], x: [10, -10, 10], }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="lg:size-90 size-60 rounded-full"
          src={karthik}
          alt=""
        />
        <h1 className="lg:text-xl text-md text-center">
          I build Scalable Web Apps and Enjoy Turning Ideas into Real-World
          Solutions
        </h1>
        <a href="#about">
          <HiArrowDownCircle className="lg:size-10 size-8 animate-spin" />
        </a>
      </motion.div>
      <motion.section
        initial={{ opacity: 0, y: 60, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{
          duration: 0.9,
        }}
        id="about"
        className="grid lg:grid-cols-2 max-w-xs lg:max-w-6xl mx-auto"
      >
        <section className="mt-20 w-full flex flex-col justify-center items-start gap-y-3 ">
          <h1 className="text-gray-600 pl-2 text-lg">ABOUT ME</h1>
          <h1 className="lg:text-6xl text-4xl w-full">
            Building Solutions with Code.
          </h1>
          <p className="text-gray-700 mt-5 w-full lg:text-xl text-md">
            I'm a Full Stack Developer who loves crafting clean, efficient and
            impactful web applications. I focus on writing clean code, designing
            intuitive user experiences and continuously learning new
            technologies.
          </p>
          <div className="flex lg:flex-row flex-col lg:gap-y-0 gap-y-5 mt-5 gap-x-10">
            <motion.button
              initial={{
                scale: 1,
              }}
              whileHover={{
                scale: 1.2,
              }}
              whileTap={{
                scale: 1,
              }}
              onClick={() => navigate("/projects")}
              className=" flex justify-center items-center text-lg bg-black text-white px-5 py-2 rounded-lg shadow-2xl gap-x-5"
            >
              View My Work <MdArrowForward />
            </motion.button>
            <a href={resume} target="_blank">
              <motion.button
              initial={{
                scale: 1,
              }}
              whileHover={{
                scale: 1.2,
              }}
              whileTap={{
                scale: 1,
              }}
              className=" flex justify-center items-center text-lg text-black border px-5 py-2 rounded-lg shadow-md gap-x-5"
            >
              Download Resume <MdDownload />
            </motion.button>
            </a>
            
          </div>
        </section>
        <section className="flex mt-20 lg:mt-40 justify-start lg:justify-center gap-x-8">
          <div className="flex flex-col gap-y-19 ">
            <HiOutlineAcademicCap className="size-10" />
            <HiOutlineCodeBracket className="size-10" />
            <HiOutlineMapPin className="size-10" />
          </div>
          <div className="flex flex-col gap-y-16 ">
            <AboutCard
              title="Education"
              subtitle="B.E in Information Science"
            />
            <AboutCard title="Projects" subtitle="2+ Completed" />
            <AboutCard title="Location" subtitle="Bengaluru, India" />
          </div>
        </section>
      </motion.section>
      <motion.section
        initial={{ opacity: 0, y: 60, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{
          duration: 0.6,
        }}
        className="flex flex-col mb-10 lg:mb-32 items-center mt-18 gap-y-5 max-w-xs p-5 lg:max-w-full justify-center mx-auto"
      >
        <h1 className="lg:text-lg text-md text-gray-800">TECH STACK</h1>
        <h1 className="lg:text-6xl text-4xl text-center">
          Technologies I work with.
        </h1>
        <div className="flex lg:flex-row flex-col gap-x-8 mt-7 lg:gap-y-0 gap-y-5 ">
          <SkillLogo src={JS} desc="JavaScript" />
          <SkillLogo src={Java} desc="Java" />
          <SkillLogo src={C} desc="C" />
          <SkillLogo src={React} desc="React.js" />
          <SkillLogo src={Git} desc="Git & GitHub" />
          <SkillLogo src={HTML} desc="HTML" />
          <SkillLogo src={CSS} desc="CSS" />
        </div>
      </motion.section>
      {/* <motion.section
        initial={{ opacity: 0, y: 60, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{
          duration: 0.9,
        }}
        className="flex flex-col mb-10 lg:mb-30 items-center lg:gap-y-5 gap-y-3 lg:max-w-full max-w-xs mx-auto justify-center"
      >
        <h1 className="text-gray-600 pl-2 text-lg">FEATURED PROJECTS</h1>
        <h1 className="lg:text-6xl text-4xl text-center">
          Some things I've built.
        </h1>
        <div className="flex lg:flex-row flex-col lg:gap-x-5 lg:mt-10 mt-3 lg:gap-y-0 gap-y-5 items-center justify-center">
          <HomeProjectCard
            src={wasteProject}
            heading="Waste Detection Using Explainable AI"
            description="AI-powered waste classification system using deep learning with Explainable AI techniques for transparent predictions."
          />
          <HomeProjectCard
            src={hospital}
            heading="Hospital Management System"
            description="A responsive web application for managing patient records, doctor assignments, and billing information."
          />
        </div>
      </motion.section> */}
      <section className="flex lg:flex-row flex-col justify-between lg:max-w-4xl max-w-xs mx-auto mb-20 items-center gap-y-5 bg-gray-50 p-6 rounded-2xl shadow-md border border-gray-100">
        <div className="flex flex-col">
          <h1 className="text-gray-600 pl-2 text-lg pb-3">LET'S CONNECT</h1>
          <h1 className="text-4xl">Have a project in mind?</h1>
          <h1 className="text-4xl lg:w-3/4">
            Let's build something great together.
          </h1>
        </div>
        <div className="lg:w-1/2 flex flex-col items-start gap-y-3">
          <p className="">
            I'm always open to discussing new projects, creative ideas or
            opportunities to be part of your vision
          </p>

          <motion.button
            initial={{
              scale: 1,
            }}
            whileHover={{
              scale: 1.2,
            }}
            whileTap={{
              scale: 1,
            }}
            onClick={() => navigate("/contacts")}
            className="flex bg-black px-5 py-2 text-white items-center justify-between lg:w-1/2 rounded-lg"
          >
            Get in Touch <HiArrowRight />
          </motion.button>
        </div>
      </section>
      <Footer />
    </motion.div>
  );
};

export default HomePage;
