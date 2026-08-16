import { HiOutlineAcademicCap } from "react-icons/hi2"
import Footer from "../components/Footer"
import Header from "../components/Header"
import EducationCard from "../components/EducationCard"
import { motion } from "framer-motion"


const EducationPage = () => {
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
            className="min-h-screen lg:max-w-full mx-auto max-w-xs">
                <div className=" lg:py-20 flex flex-col justify-center items-center gap-y-5">
                    <p className="lg:text-md text-xs text-blue-500 px-4 py-2 rounded-md bg-blue-50">MY EDUCATION</p>
                    <h1 className="text-4xl text-center lg:text-7xl">My Academic Journey</h1>
                    <p className="lg:text-xl text-md text-gray-600 lg:w-1/3 text-center">A continuous path of learning, curiosity and growth that shapes who I am today</p>
                    <HiOutlineAcademicCap className="lg:text-7xl text-4xl" />
                </div>
                <div className="lg:mx-70 lg:max-w-full mt-10 lg:mt-20 flex flex-col gap-y-10">
                    <EducationCard />
                </div>
            </motion.div>
            <div>
                <Footer />
            </div>
        </div>
    )
}

export default EducationPage