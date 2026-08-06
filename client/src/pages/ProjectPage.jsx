import { FaCode } from "react-icons/fa"
import Footer from "../components/Footer"
import Header from "../components/Header"
import HomeProjectCard from "../components/HomeProjectCard"
import wasteProject from '../assets/wasteProject.png'
import hospital from '../assets/hospital.png'

const ProjectPage = () => {
    return (
        <div>
            <div className="pb-20">
                <Header />
            </div>
            <div className="min-h-screen lg:mx-auto mx-auto max-w-xs lg:max-w-full flex flex-col">
                <div className="flex flex-col justify-center items-center lg:mt-20 gap-y-7">
                    <p className="lg:text-md text-xs text-blue-600 px-5 py-2 bg-blue-50 rounded-md border border-gray-100">MY WORK</p>
                    <h1 className="lg:text-7xl text-4xl text-center">Projects I've Built</h1>
                    <p className="lg:w-1/2 text-center lg:text-xl text-md text-gray-600">A collection of projects that showcase my skills, problem-solving approach and passion for building solutions</p>
                    <FaCode className="lg:text-6xl text-3xl" />
                </div>
                <div className="flex lg:flex-row mb-20 flex-col lg:gap-x-5 mt-10 mt-3 lg:gap-y-0 gap-y-5 items-center justify-center">
                    <HomeProjectCard src={wasteProject} heading="Waste Detection Using Explainable AI" description={"AI-powered waste classification system using deep learning with Explainable AI techniques for transparent predictions."} />

                    <HomeProjectCard src={hospital} heading="Hospital Management System" description={"A responsive web application for managing patient records, doctor assignments, and billing information."} />
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default ProjectPage