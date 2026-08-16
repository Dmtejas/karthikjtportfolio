import { FaCode } from "react-icons/fa";
import Footer from "../components/Footer";
import Header from "../components/Header";
import HomeProjectCard from "../components/HomeProjectCard";
import wasteProject from "../assets/wasteProject.png";
import hospital from "../assets/hospital.png";
import { motion } from "framer-motion";
import cinema from '../assets/cinema.png'
import retail from '../assets/retail.png'

const ProjectPage = () => {
  return (
    <div>
      <div className="pb-20">
        <Header />
      </div>
      <motion.div
        initial={{
          y: 120,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.6,
        }}
        className="min-h-screen lg:mx-auto mx-auto max-w-xs lg:max-w-full flex flex-col"
      >
        <div className="flex flex-col justify-center items-center lg:mt-20 gap-y-7">
          <motion.p
            initial={{
              y: 100,
            }}
            animate={{
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="lg:text-md text-xs text-blue-600 px-5 py-2 bg-blue-50 rounded-md border border-gray-100"
          >
            MY WORK
          </motion.p>
          <motion.h1
            initial={{
              x: 100,
            }}
            animate={{
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="lg:text-7xl text-4xl text-center"
          >
            Projects I've Built
          </motion.h1>
          <motion.p
            initial={{
              x: 100,
            }}
            animate={{
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="lg:w-1/2 text-center lg:text-xl text-md text-gray-600"
          >
            A collection of projects that showcase my skills, problem-solving
            approach and passion for building solutions
          </motion.p>
          <FaCode className="lg:text-6xl text-3xl" />
        </div>
        <div className="grid lg:grid-cols-2 grid-cols-1 max-w-7xl mx-auto gap-x-10 gap-y-10 mt-10 mb-10">
          <HomeProjectCard
            src={wasteProject}
            heading="Waste Detection Using Explainable AI"
            description={
              "An AI-based image classification system for identifying different categories of waste using deep learning, with Grad-CAM and LIME for visualizing and interpreting model predictions."
            }
            className=""
          />

          <HomeProjectCard
            src={retail}
            heading="Retail Demand Forecasting"
            description={
              "A time-series machine learning pipeline that forecasts retail demand using Linear Regression and a PyTorch LSTM, with engineered lag, rolling average, and seasonality features."
            }
            className="z-40"
          />

          <HomeProjectCard
            src={cinema}
            heading="CineMatch — Movie Recommendation Platform"
            description={
              "A movie recommendation platform built with React and FastAPI that uses a hybrid recommendation system combining collaborative filtering and content-based filtering with TF-IDF and cosine similarity."
            }
            className="z-40"
          />

          <HomeProjectCard
          src={hospital}
            heading="Hospital Management System (MediCore HMS)"
            description={
              "A full-stack hospital management system for managing patients, doctors, appointments, billing, wards, and admissions using Node.js, Express.js, MySQL, and JWT authentication."
            }
            className=""
          />
        </div>
      </motion.div>
      <Footer />
    </div>
  );
};

export default ProjectPage;
