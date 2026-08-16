import { FaCalendar, FaCertificate } from "react-icons/fa";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { HiArrowRightOnRectangle, HiOutlineCheckBadge } from "react-icons/hi2";
import { certificationData } from "../data/certificationDate";
import { MdCalendarMonth } from "react-icons/md";
import { motion } from "framer-motion";

// import {
//   SiGooglecloud,
//   SiOracle,
//   SiMeta,
//   SiHackerrank,
//   SiTensorflow,
//   SiGoogle,
// } from "react-icons/si";
// import { useNavigate } from "react-router-dom";

// export const certificationIcons = {
//   SiGooglecloud,
//   SiAmazon,
//   SiMeta,
//   SiTensorflow,
//   SiHackerrank,
// };

const Certification = () => {
  // const navigate = useNavigate()

  return (
    <motion.div
      initial={{
        y: 120,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        duration: 0.6,
      }}
    >
      <div className="pb-20">
        <Header />
      </div>
      <div className="min-h-screen max-w-xs lg:max-w-full mx-auto lg:mx-40">
        <div className="flex flex-col gap-y-5 items-center lg:mt-20">
          <motion.h1
            initial={{
              x: 420,
            }}
            animate={{
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="text-blue-600 lg:text-md text-xs bg-blue-50 px-4 py-2 rounded-md"
          >
            MY CERTIFICATIONS
          </motion.h1>
          <motion.h1
            initial={{
              y: 420,
            }}
            animate={{
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="lg:text-7xl text-4xl"
          >
            Certifications
          </motion.h1>
          <motion.p
            initial={{
              x: 420,
            }}
            animate={{
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="lg:w-1/2 text-center text-md lg:text-lg"
          >
            Credentials and achievements that validate my skills, knowledge, and
            commitment to continuous learning
          </motion.p>
          <HiOutlineCheckBadge className="lg:text-7xl text-4xl" />
        </div>
        <div className="lg:mt-20 mt-10 max-w-xs lg:max-w-full mx-auto flex flex-col lg:gap-y-0 gap-y-10">
          {certificationData.map((element, index) => {
            // const Icon = certificationIcons[certificate.logo];
            return (
              <motion.div
                initial={{
                  scale: 1,
                }}
                whileHover={{
                  scale: 1.05,
                }}

                transition={{
                    duration: 0.02
                }}
                className="flex lg:flex-row flex-col lg:w-full lg:justify-between justify-center lg:m-10 pl-5 lg:pr-20 pr-5 py-5 min-h-70 rounded-3xl shadow-sm border-gray-200 items-center border-2 w-xs hover:shadow-2xl transition-all duration-100 gap-x-10"
              >
                <div className="flex items-center justify-center">
                  <img className="lg:w-80" src={element.logo} alt="" />
                </div>
                <div className="flex flex-col w-full lg:justify-start   gap-y-5 ">
                  <div>
                    <h1 className="text-3xl font-semibold ">{element.title}</h1>
                    <h1 className="text-lg text-blue-600  ">
                      {element.organization}
                    </h1>
                  </div>

                  <h1 className="text-lg lg:w-2/3 text-gray-600">
                    {element.description}
                  </h1>
                  <div className="flex lg:flex-row gap-y-5 text-center lg:text-start flex-col gap-x-5">
                    {element.skills.map((skill) => {
                      return (
                        <div className="bg-gray-100 px-4 py-2 rounded-lg shadow-sm border border-gray-100">
                          <h1>{skill}</h1>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="flex flex-col gap-y-8 mt-10 lg:mt-0 lg:w-xs justify-start items-start">
                  <div className="flex gap-x-3 items-center justify-center">
                    <MdCalendarMonth className="text-3xl" />
                    <h1 className="text-xl">{element.issueDate}</h1>
                  </div>

                  <div>
                    <h1 className="text-lg">Credential ID</h1>
                    <h1>{element.credentialId}</h1>
                  </div>
                  <a href={element.credentialUrl} target="_blank">
                    <motion.button
                      initial={{
                        scale: 1,
                        rotate: 0
                      }}
                      whileHover={{
                        scale: 1.2,
                        rotate: 2
                      }}
                      whileTap={{
                        scale: 1
                      }}
                      className="flex gap-x-3 items-center px-5 py-3 rounded-xl border border-gray-300 text-lg"
                    >
                      View Credential{" "}
                      <HiArrowRightOnRectangle className="text-2xl" />
                    </motion.button>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </motion.div>
  );
};

export default Certification;
