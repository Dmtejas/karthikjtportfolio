import { HiArrowRight, HiArrowRightCircle } from "react-icons/hi2";

const HomeProjectCard = ({ src, heading, description }) => {
  return (
    <div className="lg:w-lg p-4 border-4 border-gray-100 shadow-lg rounded-2xl flex flex-col gap-y-5 justify-between min-h-96 items-center">
      <img className="rounded-2xl" src={src} alt="" />
      <div className="flex flex-col justify-between min-h-45">
        <h1 className=" text-2xl text-gray-800 font-semibold">{heading}</h1>
        <p className=" text-lg text-gray-500">{description}</p>
        <div className="flex justify-end">
            <HiArrowRight className="size-5 text-end" />
        </div>
        
      </div>
    </div>
  );
};

export default HomeProjectCard;
