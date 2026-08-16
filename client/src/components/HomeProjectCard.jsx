import { HiArrowRight, HiArrowRightCircle } from "react-icons/hi2";
import { motion } from "framer-motion";

const HomeProjectCard = ({ src, heading, description }) => {
  return (
    <motion.div
      // initial={{
      //   scale: 1,
      //   rotate: 0
      // }}

      // whileHover={{
      //   scale: 1.08,
      //   rotate: 2
      // }}

      animate={{
        rotate: [10, -10, 0],
      }}
      className="lg:w-lg p-4 border-4 border-gray-100 shadow-lg rounded-2xl flex flex-col gap-y-5 items-center min-h-64 justify-between"
    >
      <img className="rounded-2xl" src={src} alt="" />
      <div className="flex flex-col justify-between">
        <h1 className=" text-2xl text-gray-800 font-semibold">{heading}</h1>
        <p className=" text-lg text-gray-500">{description}</p>
        <motion.button
          initial={{
            scale: 1,
            rotate: 0,
          }}
          whileHover={{
            scale: 1.09,
          }}
          className="flex justify-end cursor-pointer"
        >
          <HiArrowRight className="size-5 text-end" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default HomeProjectCard;
