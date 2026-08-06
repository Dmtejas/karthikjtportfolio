import { educationData } from "../data/educationData"
import {
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
  HiOutlineBuildingLibrary,
} from "react-icons/hi2";

export const iconMap = {
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
  HiOutlineBuildingLibrary,
};

const EducationCard = () => {
    return (
        <div className="mb-20 w-70 mx-auto lg:w-full flex flex-col gap-y-20">
            {
                educationData.map((item) => {
                    const Icon = iconMap[item.icon]
                    return <div className="flex lg:flex-row flex-col lg:justify-between justify-center items-center lg:w-full  ">
                        <div className="hidden lg:flex flex-col items-center">
                            <Icon className="lg:text-5xl text-2xl" />
                            <div className="w-0.5 h-30 bg-black"></div>
                        </div>
                        <div className="flex flex-col gap-y-2 items-start justify-start w-full mx-5 lg:mx-10 mt-2">
                            <h1 className="text-lg lg:text-3xl">{item.title}</h1>
                            <h1 className="text-blue-600 text-lg">{item.institution}</h1>
                            <div className="flex gap-x-5">
                                <h1 className="text-lg text-gray-600">{item.duration}</h1>
                                <h1 className="text-green-600 text-lg font-semibold">{item.status}</h1>
                            </div>
                            <p className="text-gray-500 lg:text-xl lg:w-3xl">{item.description}</p>
                        </div>
                        <div className="border mt-5 lg:mt-0 w-60 flex flex-col justify-center lg:items-start py-4 px-8 rounded-2xl border-gray-100 shadow-md gap-y-3">
                            <h1 className="text-lg text-gray-600 ">{item.score.label}</h1>
                            <h1 className="text-4xl">{item.score.value}</h1>
                            <p className="text-lg text-gray-500">{item.score.note}</p>
                        </div>
                    </div>
                })
            }
        </div>
    )
}

export default EducationCard