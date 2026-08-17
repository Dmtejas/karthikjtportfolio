import {
  FaLocationArrow,
  FaMailBulk,
  FaMailchimp,
  FaPhone,
  FaTelegram,
} from "react-icons/fa";
import Footer from "../components/Footer";
import Header from "../components/Header";
import AboutCard from "../components/AboutCard";
import { motion } from "framer-motion";
import {
  MdOutlineLocalActivity,
  MdOutlineLocationCity,
  MdOutlineMail,
  MdOutlinePhone,
  MdOutlinePinDrop,
  MdOutlineSend,
  MdOutlineTimer,
} from "react-icons/md";
import FormInput from "../components/FormInput";
import { useState } from "react";
import contactService from "../service/contactService";

const initialFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const Contacts = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [success, setSuccess] = useState("")

  const handleChange = (e) => {
    setFormData((prevData) => {
      return {
        ...prevData,
        [e.target.name]: e.target.value,
      };
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const email = formData.email;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      console.log("Invalid email");
      return;
    }
    console.log("Valid email");
    const result = await contactService(formData);
    if(result) {
      alert('Thanks for the message')
    } else {
      alert('Server Error')
    }
    console.log('Service returned back')
    
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
      }}
    >
      <div className="pb-20">
        <Header />
      </div>
      <div className="min-h-screen lg:max-w-full lg:mx-40 max-w-xs mx-auto lg:mt-10 mt-10">
        <div className="flex lg:flex-row flex-col gap-x-20 lg:px-20 px-5">
          <div className="w-full flex flex-col justify-center items-start gap-y-8">
            <motion.h1
              initial={{
                y: 500,
              }}
              animate={{
                y: 0,
              }}
              transition={{
                duration: 0.6,
              }}
              className="lg:text-md text-xs text-blue-500 bg-blue-50 px-4 py-2 rounded-md"
            >
              GET IN TOUCH
            </motion.h1>
            <motion.h1
              initial={{
                x: 500,
              }}
              animate={{
                x: 0,
              }}
              transition={{
                duration: 0.6,
              }}
              className="lg:text-7xl text-5xl"
            >
              Contact Me
            </motion.h1>
            <motion.p
              initial={{
                y: 500,
              }}
              animate={{
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
              className=" text-start text-lg"
            >
              I'm always open to discussing new oportunities, interesting
              projects, or just having a chat about technology.
            </motion.p>
          </div>
          <motion.div
            initial={{
              x: 500,
            }}
            animate={{
              x: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            className=" lg:w-full w-70 justify-center flex flex-col items-center lg:gap-y-20 gap-y-10 mt-5 lg:mt-0 animate-spin [animation-duration:6s]"
          >
            <FaPhone className="lg:text-6xl text-3xl " />
            <div className="flex lg:gap-x-20 gap-x-10">
              <FaTelegram className="lg:text-6xl text-3xl " />
              <MdOutlineMail className="lg:text-9xl text-7xl " />
            </div>
            <FaLocationArrow className="lg:text-7xl text-4xl " />
          </motion.div>
        </div>
        <div className="flex lg:flex-row flex-col gap-y-15 lg:gap-x-10 mb-30 mt-10 ">
          <motion.div
            // animate={{ rotate: [-1, 1, -1] }}
            // transition={{
            //   duration: 2,
            //   repeat: Infinity,
            //   ease: "easeInOut",
            // }}
            className="flex flex-col gap-y-5 border-4 p-10 rounded-2xl border-black shadow-2xl shadow-blue-800 "
          >
            <h1 className="text-4xl">Let's Connect</h1>
            <p className="text-xl text-gray-600">
              Feel free to reach out through any of the platforms below. I'll
              get back to you as soon as possible
            </p>
            <div className="flex flex-col mt-10 gap-y-15">
              <div className="flex gap-x-5 items-center">
                <MdOutlineMail className="text-5xl" />
                <AboutCard title="Email" subtitle={"karthikjt766@gmail.com"} />
              </div>
              <div className="flex gap-x-5 items-center">
                <MdOutlinePhone className="text-5xl" />
                <AboutCard title="Phone" subtitle={"+91 6362563190"} />
              </div>
              <div className="flex gap-x-5 items-center">
                <MdOutlinePinDrop className="text-5xl" />
                <AboutCard title="Location" subtitle={"Bengaluru, India"} />
              </div>
              <div className="flex gap-x-5 items-center">
                <MdOutlineTimer className="text-5xl" />
                <AboutCard title="Availability" subtitle={"9AM - 7PM"} />
              </div>
            </div>
          </motion.div>
          <motion.div
            // animate={{ rotate: [-1, 1, -1] }}
            // transition={{
            //   duration: 2,
            //   repeat: Infinity,
            //   ease: "easeInOut",
            // }}
            className="flex flex-col w-full gap-y-3 border-4 p-5 lg:p-10 rounded-2xl border-black shadow-2xl shadow-blue-800"
          >
            <h1 className="text-3xl">Send me a message</h1>
            <p className="text-xl text-gray-600">
              Fill out the form and I'll get back to you soon
            </p>
            <form className="flex flex-col gap-y-10 w-full mt-10">
              <FormInput
                handleChange={handleChange}
                name="name"
                value={formData.name}
                placeholder="Name"
              />
              <FormInput
                handleChange={handleChange}
                name="email"
                value={formData.email}
                placeholder="Email"
              />
              <FormInput
                handleChange={handleChange}
                name="subject"
                value={formData.subject}
                placeholder="Subject"
              />
              {/* <FormInput placeholder='Name' /> */}
              <textarea
                value={formData.message}
                className="p-5 rounded-xl border border-gray-100 shadow-md"
                placeholder="Enter your message"
                onChange={handleChange}
                name="message"
                id=""
              ></textarea>
              <button
                onClick={handleFormSubmit}
                className="flex justify-center items-center gap-x-5 bg-black py-4 rounded-xl text-white text-xl shadow-2xl"
              >
                <MdOutlineSend /> Send message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      <Footer />
    </motion.div>
  );
};

export default Contacts;
